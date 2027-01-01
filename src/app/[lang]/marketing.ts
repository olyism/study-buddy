import { notFound } from "next/navigation";
import { fromSlug, languages, locales, type Locale } from "../../i18n/locales";

export type Params = { params: Promise<{ lang: string }> };
export async function pageLocale(params: Params["params"]) {
  return fromSlug((await params).lang) ?? notFound();
}
export function seo(
  locale: Locale,
  path: string,
  title: string,
  description: string,
) {
  const url = (l: Locale) => "/" + languages[l].slug + path;
  return {
    metadataBase: new URL(
      process.env.SITE_URL ?? "https://study-buddy-ruddy-sigma.vercel.app",
    ),
    title,
    description,
    alternates: {
      canonical: url(locale),
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, url(l)])),
        "x-default": path || "/",
      },
    },
  };
}
