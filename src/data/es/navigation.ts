import type { NavItem } from "@/types/navigation";
import { sections } from "@/lib/routes";

export const navItems: NavItem[] = [
  { section: sections.habitaciones, label: "Habitaciones" },
  { section: sections.areas, label: "Áreas" },
  { section: sections.empresas, label: "Empresas" },
  { section: sections.ubicacion, label: "Ubicación" },
];
