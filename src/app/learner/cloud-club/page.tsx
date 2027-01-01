import { Today } from "./Today";
import { cookies, headers } from "next/headers";
import { translator } from "../../../i18n/messages";
import { preference, detect } from "../../../i18n/locales";
import { Preview } from "./CloudClub";
export async function generateMetadata() {
  const tr = translator(
    detect(
      (await cookies()).get(preference)?.value,
      (await headers()).get("accept-language"),
    ),
  );
  return {
    title: tr("Cloud Club · Study Buddy"),
    robots: { index: false, follow: false },
  };
}
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string }>;
}) {
  return (await searchParams).mode === "show" ? <Preview /> : <Today />;
}
