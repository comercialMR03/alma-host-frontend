export const routes = {
  home: "/",
  politicas: "/politicas",
} as const;

export const sections = {
  inicio: "inicio",
  propuesta: "propuesta",
  beneficios: "beneficios",
  habitaciones: "habitaciones",
  areas: "areas",
  servicios: "servicios",
  corporativo: "corporativo",
  ubicacion: "ubicacion",
} as const;

export type SectionId = (typeof sections)[keyof typeof sections];

export function sectionHref(id: SectionId) {
  return `/#${id}` as const;
}
