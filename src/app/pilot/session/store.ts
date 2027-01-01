import { supabaseCA } from "./supabase-ca";
import { mkdirSync } from "node:fs";
import postgres from "postgres";

type Row = { id: number; data: string };
type Query = (
  statement: string,
  ...args: (string | number)[]
) => Promise<Row | undefined>;
type Work<T> = (query: Query, lock: string) => Promise<T>;
let pool: ReturnType<typeof postgres> | undefined;
let ready = false;

// Only the server connects. Keep fictional demo data outside Supabase's exposed schemas.
async function initialise(sql: postgres.TransactionSql) {
  await sql`select pg_advisory_xact_lock(747321552)`;
  await sql`create schema if not exists study_pilot`;
  await sql`revoke all on schema study_pilot from public`;
  await sql`create table if not exists study_pilot.families(
 id serial primary key, learner text unique not null, parent text unique not null,
 data text not null, expires bigint not null)`;
  await sql`create table if not exists study_pilot.sessions(
 token text primary key, family integer references study_pilot.families(id) on delete cascade,
 role text not null check(role in ('parent','learner')),expires bigint not null)`;
  await sql`alter table study_pilot.families enable row level security`;
  await sql`alter table study_pilot.sessions enable row level security`;
  await sql`revoke all on study_pilot.families,study_pilot.sessions from public`;
}

export async function transaction<T>(work: Work<T>): Promise<T> {
  const pool = connectionPool();
  if (pool) {
    const result = await pool.begin(async (sql) => {
      if (!ready) {
        const [schema] =
          await sql`select to_regclass('study_pilot.sessions') as ready`;
        if (!schema.ready) await initialise(sql);
      }
      await sql`set local search_path = study_pilot, pg_catalog`;
      // Statement text is supplied by the route only. Bind every request value separately.
      const query: Query = async (text, ...params) =>
        (await sql.unsafe<Row[]>(text, params))[0];
      return { response: await work(query, " FOR UPDATE OF f,s") };
    });
    ready = true;
    return result.response;
  }
  if (process.env.VERCEL) throw Error("Missing hosted database");
  const { DatabaseSync } = await import("node:sqlite");
  mkdirSync(".pilot-data", { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(".pilot-data/demo.sqlite");
  try {
    db.exec(`PRAGMA busy_timeout=3000;
 CREATE TABLE IF NOT EXISTS families (
 id INTEGER PRIMARY KEY, learner TEXT UNIQUE, parent TEXT UNIQUE, data TEXT, expires INTEGER
 );
 CREATE TABLE IF NOT EXISTS sessions (
 token TEXT PRIMARY KEY, family INTEGER REFERENCES families(id) ON DELETE CASCADE, role TEXT, expires INTEGER
 );
 BEGIN IMMEDIATE;`);
    const query: Query = async (text, ...params) =>
      db.prepare(text.replace(/\$\d+/g, "?")).get(...params) as Row | undefined;
    const response = await work(query, "");
    db.exec("COMMIT");
    return response;
  } finally {
    db.close();
  }
}

export function connectionPool() {
  const url =
    process.env.PILOT_POSTGRES_URL ||
    (process.env.VERCEL && process.env.POSTGRES_URL);
  if (url) {
    const connection = new URL(url);
    connection.searchParams.delete("pgbouncer");
    pool ??= postgres(connection.toString(), {
      prepare: false,
      max: 1,
      idle_timeout: 15,
      connect_timeout: 8,
      ssl: process.env.VERCEL
        ? { ca: supabaseCA, rejectUnauthorized: true }
        : undefined,
    });
    return pool;
  }
}
