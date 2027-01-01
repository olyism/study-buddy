import { cookies, headers } from "next/headers";
import { detect, preference } from "../i18n/locales";
import { LanguageProvider } from "../i18n/Language";
import Document from "./Document";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = detect(
    (await cookies()).get(preference)?.value,
    (await headers()).get("accept-language"),
  );
  return (
    <Document locale={locale}>
      <LanguageProvider initial={locale}>{children}</LanguageProvider>
    </Document>
  );
}
