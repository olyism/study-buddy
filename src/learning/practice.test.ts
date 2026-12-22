import { expect, it } from "vitest";
import {
  begin,
  due,
  empty,
  record,
  shift,
  skills,
  sydneyDate,
  variant,
  weekly,
  type History,
} from "./practice";

function answer(h: History, date: string, correct = true) {
  const q = h.sessions.at(-1)!.current;
  return record(
    h,
    correct
      ? {
          value: q.item.answer,
          choices: q.item.groups?.map((g) => g.correct) ?? [],
        }
      : null,
    date,
  );
}
const sunday = "2026-10-04";
const monday = "2026-10-05";
function complete(h: History, day: string, miss = -1) {
  let run = begin(h, day);
  for (let i = 0; i < 4; i++) run = answer(run, day, i !== miss);
  return run;
}
it("uses Sydney dates and Monday boundaries across daylight saving", () => {
  expect(sydneyDate(new Date("2026-10-04T12:59:59Z"))).toBe(sunday);
  expect(sydneyDate(new Date("2026-10-04T13:00:00Z"))).toBe(monday);
  const h = answer(begin(empty, sunday), sunday);
  expect(weekly(h, monday, true)).toMatchObject({
    total: 1,
    completed: 0,
    sunday,
  });
  expect(weekly(h, monday).total).toBe(0);
  expect(begin(h, monday)).toBe(h);
  const done = answer(answer(answer(h, monday), monday), monday);
  expect(weekly(done, monday)).toMatchObject({ completed: 1, total: 3 });
});
it("checks the previous focus after two days and adapts the next question", () => {
  const h = complete(empty, sunday, 2);
  expect(due(h, monday)).toBeUndefined();
  const day = shift(sunday, 2);
  const next = begin(h, day);
  expect(next.sessions[1].current).toMatchObject({ skill: 2, mode: "delayed" });
  expect(answer(next, day, false).sessions[1].current.skill).toBe(1);
  const passed = answer(next, day);
  expect(passed.sessions[1].current.skill).toBe(3);
  expect(weekly(passed, day).delayed).toMatchObject({ total: 1, correct: 1 });
  expect(weekly(passed, day).bySkill[2].total).toBe(0);
});
it("covers four weeks with an inactive week and separates guided from delayed results", () => {
  let h = empty;
  for (const n of [0, 3, 7, 10, 21, 24])
    h = complete(h, shift(monday, n), n === 0 ? 0 : -1);
  expect(weekly(h, shift(monday, 24), true).total).toBe(0);
  expect(weekly(h, shift(monday, 24))).toMatchObject({
    completed: 2,
    total: 8,
    guided: { total: 2, correct: 2 },
    delayed: { total: 2, correct: 2 },
  });
});
it("varies questions for eight lessons without repeating a prompt", () => {
  let h = empty;
  for (let i = 0; i < 8; i++) h = complete(h, shift(monday, i * 3), i % 4);
  expect(
    new Set(h.sessions.flatMap((s) => s.attempts.map((a) => a.item.prompt)))
      .size,
  ).toBe(32);
});
it("generates exact values and unambiguous options across all skills", () => {
  for (let i = 4; i < 100; i++)
    for (const skill of skills)
      for (const hard of [true, false]) {
        const {
          item,
          parameters: { base, rate },
        } = variant(i, skill, "independent", hard);
        expect(Number.isInteger(item.answer)).toBe(true);
        const part = (base * rate) / 100;
        expect(item.answer).toBe([part, base - part, base, base][skill]);
        if (skill >= 2)
          expect(item.prompt).toContain(
            "$" + (skill === 2 ? base - part : base + part) + " ",
          );
        for (const group of item.groups ?? [])
          expect(new Set(group.options).size).toBe(group.options.length);
      }
});
