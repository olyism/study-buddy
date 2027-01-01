import { expect, it } from "vitest";
import { detect, fromSlug, locales, languages } from "./locales";
import { translator } from "./messages";
import { empty } from "../learning/practice";
import {
  topics,
  question,
  submit,
  review,
  defaultProfile,
  type Study,
} from "../learning/study";

it("honours explicit preferences, scripts and weighted ranges", () => {
  expect(detect("en-AU", "zh-HK")).toBe("en-AU");
  expect(detect("invalid", "fr, en;q=0.3, zh-MO;q=0.8")).toBe("zh-Hant");
  expect(detect(undefined, "zh-Hans-TW")).toBe("zh-Hans");
  expect(detect(undefined, "zh-Hant-CN")).toBe("zh-Hant");
  expect(detect(undefined, "zh;q=0, *")).toBe("en-AU");
  expect(detect(undefined, "bad_tag, zh")).toBe("zh-Hans");
  for (const l of locales) expect(fromSlug(languages[l].slug)).toBe(l);
  expect(fromSlug("fr")).toBeUndefined();
});

it("keeps answers stable and renders translated questions and review steps", () => {
  const day = "2026-12-24";
  for (const topic of topics)
    for (const year of [7, 8] as const) {
      const profile = { ...defaultProfile, year };
      const active: Study["active"] = { mode: topic, started: day, marks: [] };
      let history: typeof empty = { ...empty, profile, active };
      for (let i = 0; i < 2; i++) {
        const base = question(history, day);
        const next = submit(history, day, base.answer);
        for (const locale of locales) {
          const tr = translator(locale);
          const q = question(history, day, tr);
          expect(q.answer).toBe(base.answer);
          expect(q.question + q.solution).not.toMatch(/undefined|[{}]/);
          if (locale !== "en-AU") expect(q.question).toMatch(/\p{Script=Han}/u);
          expect(review(next.active!.marks[i], tr)).toMatchObject({
            question: q.question,
            solution: q.solution,
          });
        }
        history = next;
      }
    }
});

it("keeps dictionary keys aligned and uses only known placeholders", async () => {
  const simplified = (await import("./zh-Hans.json")).default;
  const traditional = (await import("./zh-Hant.json")).default;
  expect(Object.keys(simplified).sort()).toEqual(
    Object.keys(traditional).sort(),
  );
  for (const dictionary of [simplified, traditional]) {
    for (const [key, value] of Object.entries(dictionary)) {
      expect(value.trim()).not.toBe("");
      for (const token of value.match(/\{\w+\}/g) ?? [])
        expect(key).toContain(token);
    }
  }
});
