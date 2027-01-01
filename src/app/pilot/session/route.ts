import { createHash, randomBytes } from "node:crypto";
import { mkdirSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { NextRequest, NextResponse } from "next/server";
import { start, move, plans, parentView } from "../../../learning/pilot";

// Local fictional demo only. A hosted version needs durable storage and managed auth.
const cookie = "sb-pilot";
const lifetime = 8 * 60 * 60;
type Role = "parent" | "learner";
type State = ReturnType<typeof start>;
type Event = Parameters<typeof move>[1];
const hash = (value: string) =>
  createHash("sha256").update(value).digest("hex");
const reply = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

function open() {
  mkdirSync(".pilot-data", { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(".pilot-data/demo.sqlite");
  db.exec(`PRAGMA busy_timeout=3000;
 CREATE TABLE IF NOT EXISTS families (
 id INTEGER PRIMARY KEY, learner TEXT UNIQUE, parent TEXT UNIQUE, data TEXT, expires INTEGER
 );
 CREATE TABLE IF NOT EXISTS sessions (
 token TEXT PRIMARY KEY, family INTEGER REFERENCES families(id) ON DELETE CASCADE, role TEXT, expires INTEGER
 );`);
  return db;
}
function allowed(role: Role, e: unknown): e is Event {
  if (role === "parent")
    return (
      !!e &&
      typeof e === "object" &&
      "plan" in e &&
      plans.some((p) => p === e.plan)
    );
  if (typeof e === "string")
    return [
      "choose",
      "pass",
      "hint",
      "retry",
      "later",
      "accept",
      "review",
      "approve",
      "private",
      "reset",
    ].includes(e);
  if (!e || typeof e !== "object" || Object.keys(e).length !== 1) return false;
  if ("toggle" in e) return e.toggle === "badges" || e.toggle === "rehearsal";
  return (
    "answer" in e &&
    (e.answer === null ||
      (typeof e.answer === "number" &&
        Number.isFinite(e.answer) &&
        e.answer >= 0 &&
        e.answer <= 999999999))
  );
}
function project(role: Role, state: State) {
  if (role === "parent") return parentView(state);
  const learner = { ...state };
  delete learner.plan;
  delete learner.after;
  return learner;
}

export async function POST(req: NextRequest) {
  if (process.env.VERCEL)
    return reply({ error: "This demo needs a local server." }, 503);
  if (
    req.headers.get("origin") !==
    req.nextUrl.protocol + "//" + req.headers.get("host")
  )
    return reply({}, 403);
  if (
    req.headers.get("content-type") !== "application/json" ||
    Number(req.headers.get("content-length")) > 4096
  )
    return reply({}, 400);
  const body = await req.json().catch(() => null);
  if (!body) return reply({}, 400);
  const token = hash(req.cookies.get(cookie)?.value ?? "");
  const db = open();
  try {
    db.exec("BEGIN IMMEDIATE");
    const response = handle();
    db.exec("COMMIT");
    return response;
  } finally {
    db.close();
  }

  function handle() {
    const now = Date.now();
    db.prepare("DELETE FROM families WHERE expires<=?").run(now);
    db.prepare("DELETE FROM sessions WHERE expires<=?").run(now);
    if (body.op === "create") {
      const learner = randomBytes(10).toString("hex");
      const parent = randomBytes(10).toString("hex");
      db.prepare(
        "INSERT INTO families(learner,parent,data,expires) VALUES(?,?,?,?)",
      ).run(
        hash(learner),
        hash(parent),
        JSON.stringify(start()),
        now + 7 * 86400000,
      );
      return reply({ learner, parent });
    }
    const role = body.role;
    if (role !== "learner" && role !== "parent") return reply({}, 400);
    if (body.op === "login") {
      if (typeof body.code !== "string") return reply({}, 400);
      const family = db
        .prepare(`SELECT id FROM families WHERE ${role}=?`)
        .get(hash(body.code.trim().toLowerCase()));
      if (!family)
        return reply(
          {
            error:
              "Check your code and sign-in page. Demo codes expire after seven days.",
          },
          401,
        );
      db.prepare("DELETE FROM sessions WHERE token=?").run(token);
      const session = randomBytes(32).toString("hex");
      db.prepare("INSERT INTO sessions VALUES (?,?,?,?)").run(
        hash(session),
        family.id,
        role,
        now + lifetime * 1000,
      );
      const response = reply({ ok: true });
      response.cookies.set(cookie, session, {
        httpOnly: true,
        sameSite: "strict",
        secure: req.nextUrl.protocol === "https:",
        maxAge: lifetime,
        path: "/pilot",
      });
      return response;
    }
    const row = db
      .prepare(
        "SELECT f.id,f.data FROM sessions s JOIN families f ON f.id=s.family WHERE s.token=? AND s.role=?",
      )
      .get(token, role);
    if (!row) return reply({}, 401);
    if (body.op === "logout") {
      db.prepare("DELETE FROM sessions WHERE token=?").run(token);
      const response = reply({ ok: true });
      response.cookies.set(cookie, "", { path: "/pilot", maxAge: 0 });
      return response;
    }
    let state: State = JSON.parse(String(row.data));
    const snapshot = () => {
      const view = project(role, state);
      // Version only what this viewer can see. Private activity must not change the parent response.
      return { view, version: hash(token + JSON.stringify(view)) };
    };
    if (body.op === "read") return reply(snapshot());
    if (body.op !== "move" || !allowed(role, body.event)) return reply({}, 403);
    if (body.version !== snapshot().version)
      return reply(
        {
          ...snapshot(),
          error: "This view changed. Please review it and try again.",
        },
        409,
      );
    state = move(state, body.event);
    db.prepare("UPDATE families SET data=? WHERE id=?").run(
      JSON.stringify(state),
      row.id,
    );
    return reply(snapshot());
  }
}
