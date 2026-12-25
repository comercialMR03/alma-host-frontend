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

/** Precios y fotos: iguales en todos los idiomas. */
export const roomBase = {
  deluxe: {
    slug: "deluxe",
    standardPrice: 180,
    featured: [deluxe2],
    images: [deluxe1, deluxe2, deluxe3, deluxe4, deluxe5],
  },
  deluxePremium: {
    slug: "deluxe-premium",
    standardPrice: 220,
    featured: [deluxePremium2],
    images: [
      deluxePremium1,
      deluxePremium2,
      deluxePremium3,
      deluxePremium4,
      deluxePremium5,
    ],
  },
  suitePremium: {
    slug: "suite-premium",
    standardPrice: 280,
    featured: [suitePremium1, suitePremium3],
    images: [suitePremium1, suitePremium2, suitePremium3, suitePremium4],
  },
  apartamentoFamiliar: {
    slug: "apartamento-familiar",
    standardPrice: 350,
    featured: [apartamentoFamiliar1],
    images: [
      apartamentoFamiliar1,
      apartamentoFamiliar2,
      apartamentoFamiliar3,
      apartamentoFamiliar4,
      apartamentoFamiliar5,
    ],
  },
} satisfies Record<
  string,
  Pick<Room, "slug" | "standardPrice" | "featured" | "images">
>;

const prices = Object.values(roomBase).map((room) => room.standardPrice);

export const lowestPrice = Math.min(...prices);
export const highestPrice = Math.max(...prices);
