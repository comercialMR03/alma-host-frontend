import type { es } from "@/data/es";

/** El español define qué textos debe tener cada idioma. */
export type Dictionary = typeof es;

/** Lo único que viaja al navegador: textos de los componentes interactivos. */
export type ClientDictionary = Pick<
  Dictionary,
  | "lang"
  | "a11y"
  | "bookingCopy"
  | "cta"
  | "messages"
  | "navItems"
  | "roomCopy"
  | "stayCopy"
>;
