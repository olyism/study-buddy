export const languages = {
  "en-AU": { slug: "en", name: "English", label: "Language" },
  "zh-Hans": { slug: "ch", name: "简体中文", label: "语言" },
  "zh-Hant": { slug: "zh", name: "繁體中文", label: "語言" },
} as const;
export type Locale = keyof typeof languages;
export const locales = Object.keys(languages) as Locale[];
export const preference = "study-language";
export function fromSlug(slug: string) {
  return locales.find((l) => languages[l].slug === slug);
}

export function detect(saved?: string, header?: string | null): Locale {
  const choice = locales.find((l) => l === saved);
  if (choice) return choice;
  const ranges = (header ?? "")
    .split(",")
    .map((range) => {
      const [tag, weight] = range.trim().split(/\s*;\s*q=/i);
      return { tag, q: Number(weight ?? 1) };
    })
    .filter(({ q }) => q > 0 && q <= 1)
    .sort((a, b) => b.q - a.q);
  for (const { tag } of ranges) {
    try {
      const language = new Intl.Locale(tag).maximize();
      const match = locales.find((l) => {
        const candidate = new Intl.Locale(l).maximize();
        return (
          candidate.language === language.language &&
          candidate.script === language.script
        );
      });
      if (match) return match;
    } catch {
      /* Ignore wildcard and malformed language ranges. */
    }
  }
  return "en-AU";
}
