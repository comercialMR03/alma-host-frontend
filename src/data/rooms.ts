import type { Room } from "@/types/room";

import deluxe1 from "../../public/images/habitaciones/deluxe/01.webp";
import deluxe2 from "../../public/images/habitaciones/deluxe/02.webp";
import deluxe3 from "../../public/images/habitaciones/deluxe/03.webp";
import deluxe4 from "../../public/images/habitaciones/deluxe/04.webp";
import deluxe5 from "../../public/images/habitaciones/deluxe/05.webp";

import deluxePremium1 from "../../public/images/habitaciones/deluxe-premium/01.webp";
import deluxePremium2 from "../../public/images/habitaciones/deluxe-premium/02.webp";
import deluxePremium3 from "../../public/images/habitaciones/deluxe-premium/03.webp";
import deluxePremium4 from "../../public/images/habitaciones/deluxe-premium/04.webp";
import deluxePremium5 from "../../public/images/habitaciones/deluxe-premium/05.webp";

import suitePremium1 from "../../public/images/habitaciones/suite-premium/01.webp";
import suitePremium2 from "../../public/images/habitaciones/suite-premium/02.webp";
import suitePremium3 from "../../public/images/habitaciones/suite-premium/03.webp";
import suitePremium4 from "../../public/images/habitaciones/suite-premium/04.webp";

import apartamentoFamiliar1 from "../../public/images/habitaciones/apartamento-familiar/01.webp";
import apartamentoFamiliar2 from "../../public/images/habitaciones/apartamento-familiar/02.webp";
import apartamentoFamiliar3 from "../../public/images/habitaciones/apartamento-familiar/03.webp";
import apartamentoFamiliar4 from "../../public/images/habitaciones/apartamento-familiar/04.webp";
import apartamentoFamiliar5 from "../../public/images/habitaciones/apartamento-familiar/05.webp";

export const rooms: Room[] = [
  {
    slug: "deluxe",
    name: "Habitación Deluxe",

    standardPrice: 180,
    corporatePrice: 160,
    amenities: [
      "Cama King",
      "Clóset",
      "Escritorio",
      "Baño",
      "TV",
      "Agua caliente",
      "Licuadora / Hervidor",
      "Sandwichera",
      "Utensilios básicos",
      "Minibar",
      "Plancha",
      "Secadora de cabello",
    ],
    tag: "Ideal ejecutivos",
    highlights: ["Cama King", "Escritorio", "Minibar", "TV", "Plancha"],
    images: [deluxe1, deluxe2, deluxe3, deluxe4, deluxe5],
  },
  {
    slug: "deluxe-premium",
    name: "Habitación Deluxe Premium",
    standardPrice: 220,
    corporatePrice: 200,
    amenities: [
      "Cama King",
      "Clóset",
      "Escritorio",
      "Baño",
      "Cocina empotrada",
      "Campana extractora",
      "Balón de gas",
      "TV",
      "Licuadora / Hervidor",
      "Sandwichera",
      "Minibar",
      "Plancha",
      "Secadora de cabello",
      "Sillas altas / Bancos para kitchenette",
      "Sillón",
    ],
    tag: "Con cocina",
    highlights: ["Cama King", "Cocina empotrada", "Sillón", "Minibar"],
    images: [
      deluxePremium1,
      deluxePremium2,
      deluxePremium3,
      deluxePremium4,
      deluxePremium5,
    ],
  },
  {
    slug: "suite-premium",
    name: "Suite Premium",
    standardPrice: 280,
    corporatePrice: 250,
    amenities: [
      "Cama King",
      "Kitchenette",
      "Clóset",
      "Baño totalmente equipado",
      "Agua caliente",
      "Cocina empotrada",
      "Campana extractora",
      "Balón de gas",
      "TV",
      "Licuadora",
      "Hervidor",
      "Sandwichera",
      "Microondas",
      "Arrocera",
      "Mini refrigeradora",
      "Plancha",
      "Secadora de cabello",
      "Sillas para terraza",
      "Velador",
      "Mueble repostero",
      "Juego de muebles",
      "Increíble vista",
      "Utensilios básicos para la cocina",
    ],
    tag: "Con terraza",
    highlights: [
      "Cama King",
      "Kitchenette completa",
      "Microondas",
      "Terraza",
      "Increíble vista",
    ],
    images: [suitePremium1, suitePremium2, suitePremium3, suitePremium4],
  },
  {
    slug: "apartamento-familiar",
    name: "Apartamento Familiar",
    standardPrice: 350,
    corporatePrice: 330,
    amenities: [
      "Habitación con cama King",
      "Habitación con cama Queen",
      "Sala / Comedor",
      "Clóset en ambas habitaciones",
      "Escritorio",
      "2 baños completamente equipados",
      "Cocina empotrada",
      "Campana extractora",
      "Balón de gas",
      "TV en ambas habitaciones",
      "TV en la sala / comedor",
      "Lava-seca",
      "Licuadora / Hervidor",
      "Sandwichera",
      "Microondas",
      "Refrigerador",
      "Plancha a vapor",
      "Secadora de cabello",
      "Sillas para kitchenette",
      "Sillón",
      "Juego de muebles",
      "Aspiradora",
    ],
    tag: "2 habitaciones",
    highlights: [
      "King + Queen",
      "2 baños",
      "Sala comedor",
      "Cocina",
      "Lava-seca",
    ],
    images: [
      apartamentoFamiliar1,
      apartamentoFamiliar2,
      apartamentoFamiliar3,
      apartamentoFamiliar4,
      apartamentoFamiliar5,
    ],
  },
];
