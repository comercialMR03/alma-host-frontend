import type { Metadata } from "next";
import { defaultLang, languages, localizedPath, type Lang } from "@/lib/i18n";

/** La misma página en cada idioma: { es: "/", en: "/en" }. */
export function languagePaths(path: string): Record<Lang, string> {
  return Object.fromEntries(
    languages.map((lang) => [lang, localizedPath(lang, path)]),
  ) as Record<Lang, string>;
}

/** URL oficial de la página y sus versiones en otros idiomas (hreflang). */
export function alternatesFor(
  lang: Lang,
  path: string,
): Metadata["alternates"] {
  return {
    canonical: localizedPath(lang, path),
    languages: {
      ...languagePaths(path),
      "x-default": localizedPath(defaultLang, path),
    },
  };
}
