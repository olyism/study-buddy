import { locales, type Locale } from "./locales";
import simplified from "./zh-Hans.json";
import traditional from "./zh-Hant.json";

type Message = keyof typeof simplified;
export type PlainMessage = Exclude<Message, `${string}{${string}}${string}`>;
type Fields<S extends string> =
  S extends `${string}{${infer Name}}${infer Rest}`
    ? Name | Fields<Rest>
    : never;
type Values<S extends string> = [Fields<S>] extends [never]
  ? []
  : [Record<Fields<S>, string | number>];
const dictionaries: Record<Locale, Record<Message, string> | null> = {
  "en-AU": null,
  "zh-Hans": simplified,
  "zh-Hant": traditional,
};
function createTranslator(locale: Locale) {
  const dictionary = dictionaries[locale];
  // Stored lesson content can include equations or older wording.
  const content = (text: string) =>
    dictionary && Object.hasOwn(dictionary, text)
      ? dictionary[text as Message]
      : text;
  function translate<K extends Message>(key: K, ...args: Values<K>) {
    const values: Record<string, string | number> | undefined = args[0];
    const text = content(key);
    return values
      ? text.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match))
      : text;
  }
  return Object.assign(translate, { content, locale });
}
const translations = Object.fromEntries(
  locales.map((l) => [l, createTranslator(l)]),
) as Record<Locale, ReturnType<typeof createTranslator>>;
export function translator(locale: Locale) {
  return translations[locale];
}
