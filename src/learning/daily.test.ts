import { it, expect } from "vitest";
import { dailySet, qualifies, calendar, readDays } from "./daily";
it("counts practice once per date across a year and keeps earned days after a gap", () => {
  const days = readDays('["2027-01-01","2026-12-31","2027-01-01"]');
  expect(days).toHaveLength(2);
  expect(calendar(days, "2027-01-02").streak).toBe(2);
  expect(calendar(days, "2027-01-03").streak).toBe(0);
  expect(calendar(days, "2027-01-01").week[0]).toBe("2026-12-28");
  expect(() => readDays('["2027-02-30"]')).toThrow();
});
it("requires a completed set with an attempt, even if supported", () => {
  const skip = [{ response: null, hint: false }];
  expect(qualifies([skip, skip, skip])).toBe(false);
  expect(qualifies([skip, skip, [{ response: 0, hint: true }]])).toBe(true);
  expect(qualifies([skip, [], [{ response: 5, hint: false }]])).toBe(false);
});
it("offers each key once in each of seven sets", () => {
  expect(dailySet(0).map((q) => q.key)).toEqual([7, 30, 20]);
  for (let i = 0; i < 7; i++)
    for (const { key, options } of dailySet(i))
      if (options.length) {
        expect(options).toContain(key);
        expect(new Set(options).size).toBe(3);
      }
});
