import { expect, it } from "vitest";
import { tasks, catalogue, lesson, type Item } from "../content/ratios";
import { encore } from "../content/cloud-club";
import { split, matches, parseAnswer } from "./ratio";
import { locales } from "../i18n/locales";
import { translator } from "../i18n/messages";
import { draft, move, parentView, result, start } from "./pilot";
it("freezes every released item and validates the requested parts independently", () => {
  const all = [...lesson.order.map((t) => tasks[t]), ...encore.tracks];
  expect(new Set(all.map((i) => i.id)).size).toBe(all.length);
  expect(all.map((i) => split(i).key)).toEqual([30, 12, 20, 32, 15]);
  expect({ lesson, all }).toMatchSnapshot();
  for (const item of Object.values(tasks)) {
    expect(item.working).toContain(String(item.key));
    expect(item.working).toContain(item.unit);
    for (const locale of locales) {
      const tr = translator(locale);
      expect(tr(item.working)).toContain(String(item.key));
      for (const word of tr(item.unit).split(/枚/))
        if (word) expect(tr(item.working)).toContain(word);
    }
  }
  for (const item of all) {
    expect(item.question).toContain(item.parts.join(" to "));
    expect(item.question).toContain(String(item.total));
    for (const locale of locales) {
      const tr = translator(locale);
      expect(tr(item.unit)).toBeTruthy();
      expect(tr(item.question)).toContain(String(item.total));
    }
  }
});
it("rejects invalid packs", () => {
  const a = tasks.badges;
  expect(() => catalogue([a, a])).toThrow();
  for (const change of [
    { parts: [0, 1] },
    { parts: [2.5, 1] },
    { total: 1 },
    { target: 5 },
    { target: -1 },
    { parts: [] },
    { total: 0 },
  ])
    expect(() => split({ ...a, ...change })).toThrow();
});
it("accepts ordinary decimal notation without rounding or coercing invalid input", () => {
  for (const text of [
    "",
    " ",
    "-1",
    "1e2",
    "1.2.3",
    "Infinity",
    "NaN",
    "1000000000",
    "30.",
  ])
    expect(parseAnswer(text)).toBeUndefined();
  expect(["0", "30.0", "0.001", "999999999"].map(parseAnswer)).toEqual([
    0, 30, 0.001, 999999999,
  ]);
});
it("replays a previous revision alongside a new target and blocks unknown evidence", () => {
  const changed: Item = { ...tasks.rehearsal, id: "badges@2" };
  const resolve = catalogue([tasks.badges, changed]);
  const first = move(move(start(), "choose"), { answer: 30 });
  expect(matches(resolve("badges", "badges@2")!, 30)).toBe(false);
  expect(resolve("badges", first.attempts[0].version)).toEqual(tasks.badges);
  expect(result(first)?.correct).toBe(true);
  const second = move(move(first, "later"), "accept");
  const saved = move(
    move(move(move(second, { answer: 12 }), "review"), "approve"),
    { plan: "Offer help" },
  );
  const copy = structuredClone(saved);
  expect(parentView(copy).note).toContain("30 blue badges");
  copy.attempts[0].version = "badges@99";
  expect(draft(copy)).toBeUndefined();
  expect(parentView(copy).translatedNotes).toBeUndefined();
  expect(result(copy)).toBeUndefined();
  expect(move(copy, "approve")).toBe(copy);
  expect(move(copy, "reset")).toBe(copy);
  expect(move(copy, "private").approval).toBeUndefined();
  expect(copy.attempts).toHaveLength(2);
});

it("retains all learner message placeholders across scripts", async () => {
  const { default: simplified } = await import("../i18n/zh-Hans.json");
  const { default: traditional } = await import("../i18n/zh-Hant.json");
  for (const dictionary of [simplified, traditional]) {
    for (const [key, value] of Object.entries(dictionary)) {
      // English indefinite articles have no direct equivalent in Chinese.
      for (const token of key.match(/\{\w+\}/g) ?? [])
        if (token !== "{article}") expect(value).toContain(token);
    }
  }
});
