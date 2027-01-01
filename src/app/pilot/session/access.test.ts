import { expect, it } from "vitest";
import { viewVersion, project, allowed } from "./access";
import { start, move } from "../../../learning/pilot";
it("preserves the version across reordered JSONB keys but detects real edits", () => {
  const state = start();
  const sorted = JSON.parse(
    JSON.stringify(state, (_, v) =>
      v && typeof v === "object" && !Array.isArray(v)
        ? Object.fromEntries(Object.entries(v).reverse())
        : v,
    ),
  );
  expect(viewVersion("s", state)).toBe(viewVersion("s", sorted));
  expect(viewVersion("s", state)).not.toBe(
    viewVersion("s", move(state, "choose")),
  );
});
it("keeps a parent's decision out of the learner view and private work out of the parent view", () => {
  const s = start();
  expect(project("learner", move(s, { plan: "Leave space" }))).toEqual(
    project("learner", s),
  );
  expect(project("parent", move(s, "choose"))).toEqual(project("parent", s));
  expect(allowed("parent", "approve")).toBe(false);
  expect(allowed("learner", { plan: "Offer help" })).toBe(false);
});

it("keeps parent versions stable through private work and withdrawal", () => {
  const before = move(start(), { plan: "Offer help" });
  const version = (s: typeof before) =>
    viewVersion("parent", project("parent", s));
  const partial = move(move(before, "choose"), "hint");
  const first = move(partial, { answer: 30 });
  const second = move(move(first, "later"), "accept");
  const review = move(move(second, { answer: 12 }), "review");
  const approved = move(review, "approve");
  for (const state of [
    partial,
    first,
    second,
    review,
    move(approved, "private"),
  ])
    expect(version(state)).toBe(version(before));
  expect(version(approved)).not.toBe(version(before));
});

it("locks the fields that can cross the role boundary before and after approval", () => {
  const first = move(move(start(), "choose"), { answer: 30 });
  const followUp = move(move(first, "later"), "accept");
  const reviewed = move(move(followUp, { answer: 12 }), "review");
  const planned = move(reviewed, { plan: "Leave space" });
  const approved = move(planned, "approve");
  const keys = (value: unknown) =>
    Object.keys(JSON.parse(JSON.stringify(value))).sort();
  expect(keys(project("learner", approved))).toEqual([
    "approval",
    "attempts",
    "hint",
    "include",
    "revision",
    "scene",
    "task",
  ]);
  expect(keys(project("parent", planned))).toEqual(["plan", "update"]);
  expect(keys(project("parent", approved))).toEqual([
    "note",
    "plan",
    "translatedNotes",
    "update",
  ]);
  expect(keys(project("parent", move(approved, "private")))).toEqual([
    "plan",
    "update",
  ]);
  for (const answer of [-1, Infinity, NaN, 1000000000, "30", "", false])
    expect(allowed("learner", { answer })).toBe(false);
  for (const answer of [0, 30.5, 999999999, null])
    expect(allowed("learner", { answer })).toBe(true);
});
