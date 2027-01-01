// Invoke with server environment only. Read the email on stdin, never via the command line.
import { readFileSync, writeFileSync, mkdirSync, unlinkSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { randomBytes } from "node:crypto";
import postgres from "postgres";
import { supabaseCA } from "../src/app/pilot/session/supabase-ca.ts";
const env = process.env;
const action = process.argv[2];
if (!env.POSTGRES_URL || !env.SUPABASE_URL)
  throw Error("Missing server environment");
const url = new URL(env.POSTGRES_URL);
url.searchParams.delete("pgbouncer");
const db = postgres(url.toString(), {
  ssl: { ca: supabaseCA, rejectUnauthorized: true },
  prepare: false,
  max: 1,
  onnotice: () => {},
});
async function run() {
  if (action === "migrate") {
    await db
      .unsafe(
        readFileSync(
          new URL(
            "../supabase/migrations/202701010001_family.sql",
            import.meta.url,
          ),
          "utf8",
        ),
      )
      .simple();
    console.log("Family schema ready.");
    return;
  }
  if (!["create", "admit", "revoke"].includes(action)) throw Error();
  const email = readFileSync(0, "utf8").trim().toLowerCase();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw Error();
  if (action === "revoke") {
    const deleted =
      await db`delete from study_family.households where id in (select household from study_family.memberships m join auth.users u on u.id=m.parent_id where lower(u.email)=${email}) returning id`;
    console.log("Households removed:", deleted.length);
    return;
  }
  let user;
  if (action === "create") {
    const password = randomBytes(24).toString("base64url") + "!aB7";
    const dir = join(homedir(), ".study-buddy");
    mkdirSync(dir, { recursive: true, mode: 0o700 });
    const file = join(dir, randomBytes(8).toString("hex") + ".txt");
    writeFileSync(
      file,
      `Parent sign-in: https://study-buddy-ruddy-sigma.vercel.app/parent\nEmail: ${email}\nTemporary password: ${password}\nChoose a new password at first sign-in.\n`,
      { flag: "wx", mode: 0o600 },
    );
    const res = await fetch(env.SUPABASE_URL + "/auth/v1/admin/users", {
      method: "POST",
      headers: {
        apikey: env.SUPABASE_SECRET_KEY,
        "content-type": "application/json",
      },
      body: JSON.stringify({ email, password, email_confirm: true }),
    });
    if (!res.ok) {
      unlinkSync(file);
      console.error("Supabase refused user creation", res.status);
      throw Error();
    }
    console.log("Private credentials:", file);
    user = (await res.json()).id;
  } else {
    const [row] =
      await db`select id from auth.users where lower(email)=${email} and email_confirmed_at is not null and deleted_at is null`;
    user = row?.id;
  }
  if (!user) throw Error();
  await db.begin(async (sql) => {
    const [house] =
      await sql`insert into study_family.households default values returning id`;
    await sql`insert into study_family.memberships(parent_id,household,change_password) values(${user},${house.id},${action === "create"})`;
    await sql`insert into study_family.learners(household) values(${house.id})`;
  });
  console.log("Private household created. No message sent.");
}
try {
  await run();
} catch (e) {
  console.error(
    "Family operation failed.",
    e.code ?? "Check action, account and environment.",
  );
  process.exitCode = 1;
} finally {
  await db.end();
}
