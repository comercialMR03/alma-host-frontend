import type { NavItem } from "@/types/navigation";
import { sections, sectionHref } from "@/lib/routes";

export const navItems: NavItem[] = [
  { href: sectionHref(sections.habitaciones), label: "Habitaciones" },
  { href: sectionHref(sections.areas), label: "Áreas" },
  { href: sectionHref(sections.servicios), label: "Servicios" },
  { href: sectionHref(sections.corporativo), label: "Corporativo" },
  { href: sectionHref(sections.ubicacion), label: "Ubicación" },
];
