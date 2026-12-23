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
    description: "Lo esencial para dormir bien y trabajar.",
    featured: [deluxe2],
    standardPrice: 180,
    amenities: [
      "Cama King",
      "Baño",
      "Escritorio",
      "TV",
      "Minibar",
      "Clóset",
      "Agua caliente",
      "Plancha",
      "Licuadora / Hervidor",
      "Sandwichera",
      "Utensilios básicos",
      "Secadora de cabello",
    ],
    tag: "Ideal ejecutivos",
    specs: {
      camas: "1 King",
      banos: "1",
      cocina: "Básica: lavadero y minibar",
      ademas: "Escritorio",
    },
    images: [deluxe1, deluxe2, deluxe3, deluxe4, deluxe5],
  },
  {
    slug: "deluxe-premium",
    name: "Habitación Deluxe Premium",
    description: "Con cocina, para quedarte más días.",
    featured: [deluxePremium2],
    standardPrice: 220,
    amenities: [
      "Cama King",
      "Cocina empotrada",
      "Sillón",
      "Escritorio",
      "Baño",
      "TV",
      "Minibar",
      "Sillas de barra",
      "Clóset",
      "Campana extractora",
      "Balón de gas",
      "Licuadora / Hervidor",
      "Sandwichera",
      "Plancha",
      "Secadora de cabello",
    ],
    tag: "Con cocina",
    specs: {
      camas: "1 King",
      banos: "1",
      cocina: "Sí, con barra",
      ademas: "Escritorio y sillón",
    },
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
    description: "Con cocina y terraza propia.",
    featured: [suitePremium1, suitePremium3],
    standardPrice: 280,
    amenities: [
      "Cama King",
      "Increíble vista",
      "Terraza con sillas",
      "Kitchenette",
      "Baño completo",
      "Juego de muebles",
      "TV",
      "Microondas",
      "Mini refrigeradora",
      "Clóset",
      "Agua caliente",
      "Cocina empotrada",
      "Campana extractora",
      "Balón de gas",
      "Licuadora / Hervidor",
      "Sandwichera",
      "Arrocera",
      "Utensilios de cocina",
      "Mueble repostero",
      "Velador",
      "Plancha",
      "Secadora de cabello",
    ],
    tag: "Con terraza",
    specs: {
      camas: "1 King",
      banos: "1",
      cocina: "Sí, kitchenette",
      ademas: "Terraza con vista",
    },
    images: [suitePremium1, suitePremium2, suitePremium3, suitePremium4],
  },
  {
    slug: "apartamento-familiar",
    name: "Apartamento Familiar",
    description: "Dos dormitorios, sala y cocina, para ir en grupo.",
    featured: [apartamentoFamiliar1],
    standardPrice: 350,
    amenities: [
      "Dormitorio con cama King",
      "Dormitorio con cama Queen",
      "2 baños completos",
      "Sala / Comedor",
      "Cocina empotrada",
      "Lava-seca",
      "TV en sala y dormitorios",
      "Refrigerador",
      "Clóset en cada dormitorio",
      "Escritorio",
      "Juego de muebles",
      "Sillón",
      "Sillas de barra",
      "Microondas",
      "Campana extractora",
      "Balón de gas",
      "Licuadora / Hervidor",
      "Sandwichera",
      "Plancha a vapor",
      "Secadora de cabello",
      "Aspiradora",
    ],
    tag: "2 habitaciones",
    specs: {
      camas: "1 King y 1 Queen",
      banos: "2",
      cocina: "Sí, completa",
      ademas: "Sala, comedor y lava-seca",
    },
    images: [
      apartamentoFamiliar1,
      apartamentoFamiliar2,
      apartamentoFamiliar3,
      apartamentoFamiliar4,
      apartamentoFamiliar5,
    ],
  },
];

/** Lo que tienen todas: se dice una sola vez, antes de las fichas. */
export const includedInAll = [
  "Cama King",
  "Baño propio",
  "Aire acondicionado",
  "Agua caliente",
  "Wifi y TV",
  "Clóset",
  "Plancha y secadora",
  "Piscina y rooftop",
];
