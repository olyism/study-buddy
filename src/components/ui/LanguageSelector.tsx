"use client";
import { languages, locales, type Locale } from "../../i18n/locales";
import { remember, useLanguage } from "../../i18n/Language";
import styles from "./LanguageSelector.module.css";
import { Translate } from "./icons";

export function LanguageSelector({ marketing }: { marketing?: Locale }) {
  const { locale, choose } = useLanguage();
  const current = marketing ?? locale;
  return (
    <label className={styles.root}>
      <Translate width={22} height={22} aria-hidden />
      <span aria-hidden>{languages[current].name}</span>
      <select
        aria-label={languages[current].label}
        value={current}
        onChange={(event) => {
          const next = event.target.value as Locale;
          if (!marketing) return choose(next);
          remember(next);
          const url = new URL(window.location.href);
          url.pathname = url.pathname.replace(
            /^\/[^/]+/,
            "/" + languages[next].slug,
          );
          window.location.assign(url);
        }}
      >
        {locales.map((l) => (
          <option key={l} value={l} lang={l}>
            {languages[l].name}
          </option>
        ))}
      </select>
    </label>
  );
}
