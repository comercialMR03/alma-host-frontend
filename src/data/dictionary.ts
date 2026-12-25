import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { isLang, type Lang } from "@/lib/i18n";
import type { ClientDictionary, Dictionary } from "@/types/dictionary";

const dictionaries: Record<Lang, () => Promise<Dictionary>> = {
  es: () => import("./es").then((module) => module.es),
  en: () => import("./en").then((module) => module.en),
};

/** Textos en el idioma de la página. Solo para componentes de servidor. */
export async function getDictionary(): Promise<Dictionary> {
  const current = await lang();
  if (!isLang(current)) notFound();
  return dictionaries[current]();
}

/** La parte que necesitan los componentes de cliente (ver useDictionary). */
export function toClientDictionary(dictionary: Dictionary): ClientDictionary {
  const {
    lang,
    a11y,
    bookingCopy,
    cta,
    messages,
    navItems,
    roomCopy,
    stayCopy,
  } = dictionary;
  return {
    lang,
    a11y,
    bookingCopy,
    cta,
    messages,
    navItems,
    roomCopy,
    stayCopy,
  };
}
