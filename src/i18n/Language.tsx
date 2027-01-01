"use client";
import { createContext, useContext, useState } from "react";
import { preference, type Locale } from "./locales";
import { translator } from "./messages";

export function remember(locale: Locale) {
  document.cookie =
    preference + "=" + locale + "; Path=/; Max-Age=31536000; SameSite=Lax";
}

const Language = createContext({ locale: "en-AU" as Locale, choose: remember });
export function LanguageProvider({
  initial,
  children,
}: {
  initial: Locale;
  children: React.ReactNode;
}) {
  const [locale, setLocale] = useState(initial);
  function choose(value: Locale) {
    remember(value);
    document.documentElement.lang = value;
    setLocale(value);
  }
  return <Language value={{ locale, choose }}>{children}</Language>;
}
export function useLanguage() {
  return useContext(Language);
}
export function useText() {
  return translator(useLanguage().locale);
}
