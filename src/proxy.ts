import { NextResponse, type NextRequest } from "next/server";
import {
  defaultLang,
  isLang,
  langCookie,
  localizedPath,
  preferredLang,
} from "@/lib/i18n";

/** Lleva cada visita a su idioma. El español se sirve sin "/es" en la URL. */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const { pathname } = url;
  const firstSegment = pathname.split("/")[1];

  // "/es/politicas" pasa a "/politicas", para que no haya dos URLs iguales
  if (firstSegment === defaultLang) {
    url.pathname = pathname.slice(defaultLang.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  if (isLang(firstSegment)) return NextResponse.next();

  const lang = preferredLang(
    request.cookies.get(langCookie)?.value,
    request.headers.get("accept-language"),
  );

  if (lang !== defaultLang) {
    url.pathname = localizedPath(lang, pathname);
    return NextResponse.redirect(url);
  }

  url.pathname = `/${defaultLang}${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Todo menos los archivos internos de Next y los que tienen extensión
  matcher: ["/((?!_next/|.*\\..*).*)"],
};
