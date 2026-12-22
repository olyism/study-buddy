import { it, expect } from "vitest";
import { review, matches, type Response } from "./lesson";
import { quiz, paths } from "../content/items";
const good = [
  { value: 14, choices: [] },
  { value: 72, choices: [1] },
  { value: 60, choices: [1, 2] },
];
it("validates the keys against the worked maths", () => {
  expect(quiz.map((q) => q.answer)).toEqual([70 * 0.2, 90 * 0.8, 48 / 0.8]);
  expect(paths.map((p) => p.check.answer)).toEqual([
    85 * 0.2,
    80 * 0.75,
    54 / 0.75,
    80,
  ]);
  expect(good.every((a, i) => matches(quiz[i], a))).toBe(true);
});
it.each([0, 1, 2, 3])(
  "targets the earliest gap %i and separates the check",
  (i) => {
    const responses: Response[] = good.map((r, j) => (j < i ? r : null));
    expect(review(responses).focus).toBe(i);
    expect(review([...responses, null]).outcome).toBe("skipped");
    expect(review([...responses, { value: 0, choices: [] }]).outcome).toBe(
      "missed",
    );
    expect(
      review([...responses, { value: paths[i].check.answer, choices: [] }])
        .outcome,
    ).toBe("correct");
  },
);
it("checks the method even when the price is right", () => {
  for (const choices of [[0, 2], [1, 0], []])
    expect(review([...good.slice(0, 2), { value: 60, choices }]).focus).toBe(2);
  expect(review([good[0], { value: 18, choices: [0] }, null]).focus).toBe(1);
});
it("reports a specific pattern only when the steps and number agree", () => {
  expect(review([good[0], { choices: [0], value: 18 }, null]).observation).toBe(
    "discount",
  );
  expect(
    review([...good.slice(0, 2), { choices: [0, 0], value: 57.6 }]).observation,
  ).toBe("base");
  expect(
    review([...good.slice(0, 2), { choices: [0, 0], value: 60 }]).observation,
  ).toBeNull();
});
