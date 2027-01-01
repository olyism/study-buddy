import { translator } from "../../i18n/messages";
import type { Locale } from "../../i18n/locales";
import { AppLink } from "./AppLink";
import { languages } from "../../i18n/locales";
import { LanguageSelector } from "../../components/ui/LanguageSelector";
import Link from "next/link";
import { ArrowUpRight } from "../../components/ui/icons";
import s from "./home.module.css";

export function Wordmark({ locale }: { locale: Locale }) {
  const tr = translator(locale);
  return (
    <Link
      className={s.logo}
      href={"/" + languages[locale].slug}
      aria-label={tr("Study Buddy home")}
    >
      <svg
        width="44"
        height="42"
        viewBox="0 0 44 42"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M22 9V3M13 11l-4-5m22 5 4-5"
          stroke="#df7726"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M21 20Q14 13 2 14L3 34Q13 33 21 39ZM23 20Q30 13 42 14L41 34Q31 33 23 39Z"
          fill="currentColor"
        />
        <path
          d="M8 21q5 0 8 3m12 0q3-3 8-3"
          stroke="#fcf9ef"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      Study Buddy
    </Link>
  );
}

export function Header({
  locale,
  pricing = false,
}: {
  locale: Locale;
  pricing?: boolean;
}) {
  const tr = translator(locale);
  const base = "/" + languages[locale].slug;
  return (
    <header className={s.bar}>
      <a className="skip-link" href="#content">
        {tr("Skip to content")}
      </a>
      <Wordmark locale={locale} />
      <nav aria-label={tr("Main")}>
        <Link href={base + "#how"}>{tr("How it works")}</Link>
        <Link href={base + "#week"}>{tr("Weekly brief")}</Link>
        <Link href={base + "#faq"}>{tr("FAQs")}</Link>
      </nav>
      <Link
        className={s.pricingLink}
        href={base + "/pricing"}
        aria-current={pricing ? "page" : undefined}
      >
        {tr("Pricing")}
      </Link>
      <LanguageSelector marketing={locale} />
      <AppLink locale={locale} className={s.open} href="/app">
        {tr("Open app")} <ArrowUpRight width={18} height={18} />
      </AppLink>
    </header>
  );
}
