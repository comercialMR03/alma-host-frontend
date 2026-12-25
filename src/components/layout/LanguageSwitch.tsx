"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import { useDictionary } from "@/components/common/DictionaryProvider";
import { langCookie, languages, localizedPath, type Lang } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

const names: Record<Lang, string> = { es: "Español", en: "English" };

const ONE_YEAR = 60 * 60 * 24 * 365;

function rememberLang(lang: Lang) {
  document.cookie = `${langCookie}=${lang}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
}

/** ES / EN: abre la misma página en el otro idioma. */
export default function LanguageSwitch({ className }: { className?: string }) {
  const { lang: current, a11y } = useDictionary();
  const segment = useSelectedLayoutSegment();
  const path =
    Object.values(routes).find((route) => route === `/${segment}`) ??
    routes.home;

  return (
    <ul aria-label={a11y.chooseLanguage} className={cn("flex", className)}>
      {languages.map((lang) => (
        <li
          key={lang}
          className="flex items-center not-first:before:h-4 not-first:before:w-px not-first:before:bg-current/50 not-first:before:content-['']"
        >
          {/* Enlace normal: cambia <html lang> y pasa por el proxy con la cookie */}
          <a
            href={localizedPath(lang, path)}
            hrefLang={lang}
            lang={lang}
            aria-label={names[lang]}
            aria-current={lang === current ? "true" : undefined}
            onClick={() => rememberLang(lang)}
            className={cn(
              "flex min-h-11 items-center px-2.5 text-sm uppercase transition-opacity hover:opacity-100",
              lang === current ? "font-semibold" : "opacity-70",
            )}
          >
            {lang}
          </a>
        </li>
      ))}
    </ul>
  );
}
