export const routes = {
  home: "/",
  politicas: "/politicas",
} as const;

export const sections = {
  inicio: "inicio",
  habitaciones: "habitaciones",
  areas: "areas",
  servicios: "servicios",
  empresas: "empresas",
  ubicacion: "ubicacion",
} as const;

export type SectionId = (typeof sections)[keyof typeof sections];

export function sectionHref(id: SectionId) {
  return `/#${id}` as const;
}
