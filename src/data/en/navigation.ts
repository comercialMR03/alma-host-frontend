import type { NavItem } from "@/types/navigation";
import { sections } from "@/lib/routes";

export const navItems: NavItem[] = [
  { section: sections.habitaciones, label: "Rooms" },
  { section: sections.areas, label: "Amenities" },
  { section: sections.empresas, label: "Business" },
  { section: sections.ubicacion, label: "Location" },
];
