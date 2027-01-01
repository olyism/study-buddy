import { languages, locales } from "../../i18n/locales";
import Document from "../Document";
import { pageLocale, type Params } from "./marketing";

export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((l) => ({ lang: languages[l].slug }));
}
export default async function Layout({
  children,
  params,
}: Params & { children: React.ReactNode }) {
  return <Document locale={await pageLocale(params)}>{children}</Document>;
}
