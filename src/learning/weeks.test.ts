import { it, expect } from "vitest";
import weeks from "../content/ratios/weeks.json";
import { practiceDay, validateWeeks } from "../content/ratios/weeks";
import { spine, validateSpine } from "../content/ratios/spine";
import { clubCopy, rooftopCopy, explanation } from "../content/ratios/daily";
import { translator } from "../i18n/messages";
import { dailySet } from "./daily";
import { readHistory, evidence } from "./history";

it("resolves prerequisites and rejects stale, cyclic or malformed content", () => {
  expect(() => validateSpine([...spine].reverse())).toThrow();
  expect(() =>
    validateSpine([{ ...spine[0], requires: [spine[0].skill] }]),
  ).toThrow();
  expect(() => validateWeeks([...weeks, weeks[0]])).toThrow();
  expect(() =>
    validateWeeks([
      { ...weeks[0], skills: ["unknown", ...weeks[0].skills.slice(1)] },
    ]),
  ).toThrow();
  expect(() =>
    validateWeeks([{ ...weeks[0], days: weeks[0].days.slice(1) }]),
  ).toThrow();
  const bad = structuredClone(weeks);
  bad[0].days[0][0][2] = 43;
  expect(() => validateWeeks(bad)).toThrow();
});
it("rolls into new material and reviews the final pack after exhaustion", () => {
  expect(practiceDay(6).day).toBe(7);
  expect(practiceDay(7).pack).toBe("ratio-choose-part@1");
  expect(dailySet(7).map((q) => q.key)).toEqual([8, 18, 25]);
  expect(practiceDay(weeks.length * 7).revisionPractice).toBe(true);
});
it("checks all released items across both worlds and three languages", () => {
  for (let i = 0; i < weeks.length * 7; i++)
    dailySet(i).forEach(({ key, item, options }, step) => {
      const [a, b] = item.parts;
      expect(key).toBe(
        step ? (item.total / (a + b)) * item.parts[item.target] : a + b,
      );
      if (options.length) {
        expect(options).toContain(key);
        expect(new Set(options).size).toBe(3);
      }
      for (const locale of ["en-AU", "zh-Hans", "zh-Hant"] as const)
        for (const copy of [clubCopy, rooftopCopy]) {
          const tr = translator(locale);
          const { prompt, unit, hint } = copy(tr, step, item);
          expect(prompt + hint + explanation(tr, step, item, unit)).not.toMatch(
            /[{}]/,
          );
          if (locale !== "en-AU") expect(prompt).toMatch(/[\u4e00-\u9fff]/);
          if (locale === "en-AU" && step) {
            const names =
              copy === clubCopy
                ? [
                    ["red", "blue"],
                    ["mint green", "silver"],
                  ]
                : [
                    ["light sensors", "moisture sensors"],
                    ["scan", "water"],
                  ];
            const target = names[step - 1][item.target];
            expect(unit).toContain(target.split(" ")[0]);
            expect(prompt.split("How many").pop()!.toLowerCase()).toContain(
              target,
            );
          }
        }
    });
});
it("keeps first attempts, hints and retries distinct and rejects altered history", () => {
  const entry = evidence("2027-01-02", 7, false, [
    [{ response: null, hint: false }],
    [
      { response: 30, hint: false },
      { response: 18, hint: true },
    ],
    [{ response: 25, hint: false }],
  ]);
  expect(
    entry.items[1].attempts.map((a) => [a.outcome, a.retry, a.hint]),
  ).toEqual([
    ["incorrect", false, false],
    ["correct", true, true],
  ]);
  expect(readHistory(JSON.stringify([entry]))).toEqual([entry]);
  expect(() =>
    readHistory(JSON.stringify([{ ...entry, pack: "unknown@1" }])),
  ).toThrow();
  expect(readHistory(null)).toBeNull();
});

it("pins overflow practice to the existing pack when a later pack is published", () => {
  const index = weeks.length * 7;
  const record = evidence("2027-01-02", index, false, [
    [{ response: 8, hint: false }],
    [{ response: null, hint: false }],
    [{ response: null, hint: false }],
  ]);
  expect(record.index).toBe(index - 7);
  expect(record.replay).toBe(true);
  expect(readHistory(JSON.stringify([record]))).toEqual([record]);
});
