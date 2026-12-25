import { localizedPath, type Lang } from "@/lib/i18n";

export const routes = {
  home: "/",
  politicas: "/politicas",
} as const;

export const sections = {
  inicio: "inicio",
  habitaciones: "habitaciones",
  areas: "areas",
  empresas: "empresas",
  preguntas: "preguntas",
  ubicacion: "ubicacion",
} as const;

export type SectionId = (typeof sections)[keyof typeof sections];

export function sectionHref(lang: Lang, id: SectionId) {
  return `${localizedPath(lang, routes.home)}#${id}`;
}
