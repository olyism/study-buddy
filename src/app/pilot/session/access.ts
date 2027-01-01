import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { start, move, plans, parentView } from "../../../learning/pilot";
type Role = "parent" | "learner";
export type State = ReturnType<typeof start>;
type Event = Parameters<typeof move>[1];
export const hash = (value: string) =>
  createHash("sha256").update(value).digest("hex");
export const reply = (body: unknown, status = 200) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });

export function allowed(role: Role, e: unknown): e is Event {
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
export function project(role: Role, state: State) {
  if (role === "parent") return parentView(state);
  const learner = { ...state };
  delete learner.plan;
  delete learner.after;
  return learner;
}

// Postgres JSONB can reorder keys between a successful save and the next read.
export function viewVersion(token: string, view: unknown) {
  return hash(
    token +
      JSON.stringify(view, (_, value) =>
        value && typeof value === "object" && !Array.isArray(value)
          ? Object.fromEntries(
              Object.keys(value)
                .sort()
                .map((key) => [key, value[key]]),
            )
          : value,
      ),
  );
}
