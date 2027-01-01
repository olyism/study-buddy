import { expect, it } from "vitest";
import { draft, move, parentView, start } from "./pilot";

function run(...actions: Parameters<typeof move>[1][]) {
  return actions.reduce<ReturnType<typeof start>>(move, start());
}
const first = ["choose", "hint", { answer: 30 }, "later", "accept"] as const;
const full = [...first, { answer: 12 }, "review", "approve"] as const;

it("distinguishes prompting from maths help and never infers reasoning", () => {
  const s = run(...full);
  expect(s.attempts[0]).toMatchObject({
    hint: true,
    response: 30,
    method: "unknown",
  });
  expect(s.attempts[1]).toMatchObject({
    hint: false,
    response: 12,
    initiation: "invited",
  });
  expect(draft(s)).toContain("haven’t seen how");
  expect(parentView(s).note).toBeUndefined();
  expect(parentView(move(s, { plan: "Offer help" })).note).toBe(draft(s));
});
it("preserves a skip and the supported correction", () => {
  const s = run(
    ...first,
    { answer: null },
    "retry",
    "hint",
    { answer: 12 },
    "review",
  );
  expect(s.attempts.map((x) => x.response)).toEqual([30, null, 12]);
  expect(draft(s)).toContain("12 minutes with a hint");
  expect(draft(s)).toContain("draw equal shares");
});
it("keeps the first wrong answer without diagnosing it", () => {
  const s = run(...first, { answer: 8 });
  expect(draft(s)).toContain("didn’t match");
  expect(move(move(s, "retry"), { answer: 12 }).attempts[1].response).toBe(8);
});
it("omits a skipped follow-up", () => {
  const s = run(...first, { answer: null }, "review");
  expect(draft(s)).not.toMatch(/rehearsal|invitation|later/);
});
it("invalidates an approved version on edits, including undo", () => {
  const s = run(...full, { plan: "Leave space" }, { toggle: "rehearsal" });
  expect(parentView(s).note).toBeUndefined();
  expect(parentView(move(s, "approve")).note).not.toContain("minutes");
  expect(parentView(move(s, { toggle: "rehearsal" })).note).toBeUndefined();
});
it("clears the comparison on withdrawal and both roles on reset", () => {
  const s = run(
    ...full,
    { plan: "Offer help" },
    { plan: "Leave space" },
    "private",
  );
  expect(parentView(s)).toEqual(parentView(run({ plan: "Offer help" })));
  expect(move(s, "reset")).toEqual(start());
});

it("only translates approved details while sharing is active", () => {
  const state = run(...full, { plan: "Offer help" });
  expect(parentView(state).translatedNotes?.["zh-Hant"]).toContain("12 分鐘");
  const changed = move(state, { toggle: "rehearsal" });
  expect(parentView(changed).translatedNotes).toBeUndefined();
  const approved = move(changed, "approve");
  const translations = parentView(approved).translatedNotes;
  expect(translations?.["zh-Hans"]).toContain("30 枚蓝色徽章");
  expect(JSON.stringify(translations)).not.toContain("12");
  expect(parentView(move(approved, "private")).translatedNotes).toBeUndefined();
});

it("freezes released v1 questions and the approved multilingual note", async () => {
  const { tasks } = await import("./pilot");
  const approved = run(...full, { plan: "Leave space" });
  expect({
    items: Object.values(tasks).map(
      ({ id, title, question, hint, unit, working, key }) => ({
        id,
        title,
        question,
        hint,
        unit,
        working,
        key,
      }),
    ),
    attempts: approved.attempts,
    notes: parentView(approved).translatedNotes,
  }).toMatchSnapshot();
});
it("preserves partial work, pass and skips without inventing evidence", () => {
  expect(run("choose", "hint")).toMatchObject({
    scene: "question",
    hint: true,
    attempts: [],
  });
  for (const state of [
    run("pass"),
    run(...first.slice(0, -1), "pass"),
    run(
      "choose",
      { answer: null },
      "later",
      "accept",
      { answer: null },
      "review",
    ),
  ]) {
    expect(state.scene).toBe("done");
    expect(parentView(state).note).toBeUndefined();
    expect(move(state, "reset")).toEqual(start());
  }
});
