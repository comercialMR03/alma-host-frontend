import desktop from "../../public/images/hero/hero.webp";
import mobile from "../../public/images/hero/hero-mobile.webp";
import { rooms } from "@/data/rooms";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

const lowestPrice = Math.min(...rooms.map((room) => room.standardPrice));

export const hero = {
  eyebrow: "Hospedaje boutique en Pucallpa",
  title: "Descansa, trabaja y explora Pucallpa",
  subtitle: "Habitaciones, suites y departamentos con piscina y rooftop.",
  facts: [
    `Desde ${formatPrice(lowestPrice)} la noche`,
    "Wifi de alta velocidad",
    "Factura para empresas",
  ],
  imageAlt: `${site.name} en Pucallpa`,
  images: { desktop, mobile },
};
