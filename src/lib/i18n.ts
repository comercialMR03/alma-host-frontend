export const languages = ["es", "en"] as const;

export type Lang = (typeof languages)[number];

/** El español no lleva prefijo: "/" es español y "/en" es inglés. */
export const defaultLang: Lang = "es";

/** Recuerda el idioma que el visitante eligió en el menú. */
export const langCookie = "lang";

/** Códigos regionales para fechas, horas y redes sociales. */
export const locales: Record<Lang, string> = { es: "es-PE", en: "en-US" };

export function isLang(value: string | undefined): value is Lang {
  return languages.some((lang) => lang === value);
}

/** "/politicas" en inglés es "/en/politicas"; en español queda igual. */
export function localizedPath(lang: Lang, path: string): string {
  if (lang === defaultLang) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/** Idioma elegido antes o, si no hay, el primero del navegador que tengamos. */
export function preferredLang(
  chosen: string | undefined,
  acceptLanguage: string | null,
): Lang {
  if (isLang(chosen)) return chosen;

  const accepted = (acceptLanguage ?? "")
    .split(",")
    .map((entry) => {
      const [tag = "", quality] = entry.trim().split(";q=");
      return {
        lang: tag.split("-")[0]?.toLowerCase(),
        quality: quality === undefined ? 1 : Number(quality),
      };
    })
    .filter(({ quality }) => quality > 0)
    .sort((a, b) => b.quality - a.quality);

  return accepted.map(({ lang }) => lang).find(isLang) ?? defaultLang;
}

/** Completa un texto: fill("Foto {n}", { n: 2 }) da "Foto 2". */
export function fill(
  text: string,
  values: Record<string, string | number>,
): string {
  return text.replace(/\{(\w+)\}/g, (match, key: string) =>
    String(values[key] ?? match),
  );
}
