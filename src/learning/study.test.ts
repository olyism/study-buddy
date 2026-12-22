import { validStudy } from "./study";
import { it, expect } from "vitest";
import { empty, begin, record, type History } from "./practice";
import {
  topics,
  skills,
  evidence,
  week,
  recommend,
  question,
  defaultProfile,
  submit,
  type Round,
} from "./study";
const day = "2026-10-05";
function start(mode: Round["mode"], year: 7 | 8 = 7): History {
  return {
    ...empty,
    profile: { ...defaultProfile, year },
    active: { started: day, mode, marks: [] },
  };
}
it("samples each topic once and prioritises the missed skill", () => {
  let h = start("Diagnostic");
  for (const [i, answer] of [6, 3, 3.25, 15, 3, 22].entries()) {
    expect(question(h, day)).toMatchObject({ topic: topics[i], answer });
    h = submit(h, day, i === 1 ? null : answer);
  }
  expect(recommend(h, day)).toBe("Fractions");
  expect(week(h, day).hits).toBe(5);
  expect(week(h, day, 1).rows).toHaveLength(0);
  h = {
    ...h,
    rounds: [h.active!],
    active: { started: day, mode: "Daily", marks: [] },
  };
  expect(question(h, day).topic).toBe("Fractions");
  h = submit(h, day, 0);
  expect(question(h, day).topic).toBe("Fractions");
  expect(week(h, day).completed).toBe(1);
  expect(week(h, "2026-10-12", 1).rows).toHaveLength(7);
});
it("keeps the new profile and active session through legacy lessons", () => {
  const h = start("Geometry", 8);
  const next = record(begin(h, day), null, day);
  expect(next.active).toEqual(h.active);
  expect(next.profile).toEqual(h.profile);
  expect(skills(evidence(next))[0].level).toBe(1);
});
it("generates exact answerable questions across both years", () => {
  for (const topic of topics)
    for (const year of [7, 8] as const) {
      let h = start(topic, year);
      const prompts = new Set();
      for (let i = 0; i < 5; i++) {
        const q = question(h, day);
        expect(q.answer).toBe(Number(q.answer.toFixed(2)));
        expect(q.answer).toBeGreaterThan(0);
        expect(q.question).not.toContain("undefined");
        prompts.add(q.question);
        h = submit(h, day, q.answer);
      }
      expect(prompts.size).toBe(5);
      expect(skills(evidence(h)).find((s) => s.topic === topic)?.level).toBe(3);
    }
});
it("accepts older saves and rejects malformed practice records", () => {
  expect(validStudy(empty)).toBe(true);
  expect(validStudy(start("Decimals"))).toBe(true);
  expect(
    validStudy({
      ...empty,
      rounds: [{ mode: "Diagnostic", started: day, marks: [] }],
    }),
  ).toBe(false);
});
