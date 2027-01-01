import { NextResponse, type NextRequest } from "next/server";
import { languages, detect, preference } from "./i18n/locales";

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const locale = detect(
    request.cookies.get(preference)?.value,
    request.headers.get("accept-language"),
  );
  url.pathname =
    "/" + languages[locale].slug + (url.pathname === "/" ? "" : url.pathname);
  const response = NextResponse.redirect(url);
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = { matcher: ["/", "/pricing"] };
