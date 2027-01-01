"use client";
import { remember } from "../../i18n/Language";
import type { Locale } from "../../i18n/locales";

// Cross the marketing/app root layout boundary with a fresh cookie-aware request.
export function AppLink({
  locale,
  ...props
}: React.ComponentProps<"a"> & { locale: Locale }) {
  return <a {...props} onClick={() => remember(locale)} />;
}
