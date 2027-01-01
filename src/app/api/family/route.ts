import { randomBytes } from "node:crypto";
import { NextRequest } from "next/server";
import { connectionPool } from "../../pilot/session/store";
import {
  hash,
  viewVersion,
  reply,
  allowed,
  project,
  type State,
} from "../../pilot/session/access";
import { move, start } from "../../../learning/pilot";

const cookie = "sb-family";
const denied = () =>
  reply(
    { error: "Check your sign-in details or ask for a fresh invitation." },
    401,
  );
const unavailable = () =>
  reply({ error: "Family access is unavailable." }, 503);
async function auth(path: string, body: object, jwt?: string) {
  const base = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!base || !key) throw Error();
  return fetch(base + "/auth/v1/" + path, {
    method: jwt ? "PUT" : "POST",
    headers: {
      apikey: key,
      "Content-Type": "application/json",
      ...(jwt ? { Authorization: "Bearer " + jwt } : {}),
    },
    body: JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  });
}
export async function POST(req: NextRequest) {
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
  const { role, op } = body ?? {};
  if (role !== "parent" && role !== "learner") return reply({}, 400);
  const token = hash(req.cookies.get(cookie)?.value ?? "");
  if (op !== "login" && !req.cookies.has(cookie)) return denied();
  try {
    const db = connectionPool();
    if (!db) return unavailable();
    if (op === "login") {
      const session = randomBytes(32).toString("hex");
      const maxAge = (role === "parent" ? 7 : 30) * 86400;
      let parentId: string | undefined;
      if (role === "parent") {
        const { email, password, newPassword } = body;
        if (
          typeof email !== "string" ||
          typeof password !== "string" ||
          !password
        )
          return denied();
        const res = await auth("token?grant_type=password", {
          email,
          password,
        });
        if (!res.ok) return denied();
        const identity = await res.json();
        parentId = identity.user?.id;
        if (!parentId || !identity.access_token) return denied();
        const [member] =
          await db`select change_password from study_family.memberships where parent_id=${parentId}`;
        if (!member) return denied();
        if (member.change_password) {
          if (
            typeof newPassword !== "string" ||
            newPassword.length < 12 ||
            newPassword === password
          )
            return reply(
              {
                change: true,
                error: "Choose a new password of at least 12 characters.",
              },
              401,
            );
          const changed = await auth(
            "user",
            { password: newPassword },
            identity.access_token,
          );
          if (!changed.ok)
            return reply(
              {
                change: true,
                error: "Choose a different password and try again.",
              },
              401,
            );
          await db`update study_family.memberships set change_password=false where parent_id=${parentId}`;
        }
      } else if (typeof body.code !== "string" || !body.code.trim())
        return denied();
      const ok = await db.begin(async (sql) => {
        const [row] = parentId
          ? await sql`select household from study_family.memberships where parent_id=${parentId} and not change_password`
          : await sql`update study_family.learners set pairing_hash=null,pairing_until=null where pairing_hash=${hash(body.code.trim().toLowerCase())} and pairing_until>now() returning household`;
        if (!row) return false;
        await sql`delete from study_family.sessions where token_hash=${token} or expires<=now()`;
        if (role === "learner")
          await sql`delete from study_family.sessions where household=${row.household} and role='learner'`;
        await sql`insert into study_family.sessions values(${hash(session)},${row.household},${role},now()+${maxAge}*interval '1 second')`;
        return true;
      });
      if (!ok) return denied();
      const response = reply({ ok: true });
      response.cookies.set(cookie, session, {
        httpOnly: true,
        sameSite: "strict",
        secure: req.nextUrl.protocol === "https:",
        path: "/api/family",
        maxAge,
      });
      return response;
    }
    if (op === "logout") {
      await db`delete from study_family.sessions where token_hash=${token} and role=${role}`;
      const response = reply({ ok: true });
      response.cookies.set(cookie, "", { path: "/api/family", maxAge: 0 });
      return response;
    }
    return await db.begin(async (sql) => {
      const [row] =
        await sql`select l.household,l.progress,l.pairing_until>now() as pairing,exists(select 1 from study_family.sessions d where d.household=l.household and d.role='learner' and d.expires>now()) as paired
 from study_family.sessions s join study_family.learners l using(household)
 join study_family.memberships m using(household) join auth.users u on u.id=m.parent_id
 where s.token_hash=${token} and s.role=${role} and s.expires>now() and not m.change_password
 and u.deleted_at is null and (u.banned_until is null or u.banned_until<=now())
 ${op === "read" ? sql`` : sql`for update of l,s`}`;
      if (!row) return denied();
      if (role === "parent" && (op === "pair" || op === "revoke")) {
        if (op === "pair") {
          const code = randomBytes(8).toString("hex");
          await sql`update study_family.learners set pairing_hash=${hash(code)},pairing_until=now()+interval '10 minutes' where household=${row.household}`;
          return reply({ code });
        }
        await sql`update study_family.learners set pairing_hash=null,pairing_until=null where household=${row.household}`;
        await sql`delete from study_family.sessions where household=${row.household} and role='learner'`;
        return reply({ ok: true });
      }
      let state: State = row.progress ?? start();
      const snapshot = () => {
        const view = project(role, state);
        return {
          view,
          version: viewVersion(token, view),
          ...(role === "parent"
            ? { paired: row.paired, pairing: row.pairing }
            : {}),
        };
      };
      if (op === "read") return reply(snapshot());
      if (op !== "move" || !allowed(role, body.event)) return reply({}, 403);
      if (snapshot().version !== body.version)
        return reply(
          {
            ...snapshot(),
            error: "This view changed. Please review it and try again.",
          },
          409,
        );
      state = move(state, body.event);
      await sql`update study_family.learners set progress=${sql.json(JSON.parse(JSON.stringify(state)))} where household=${row.household}`;
      return reply(snapshot());
    });
  } catch {
    return unavailable();
  }
}
