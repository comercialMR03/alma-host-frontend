import desktop from "../../public/images/hero/hero.webp";
import mobile from "../../public/images/areas/piscina.webp";
import { rooms } from "@/data/rooms";
import { formatPrice } from "@/lib/format";

const lowestPrice = Math.min(...rooms.map((room) => room.standardPrice));

export const hero = {
  title: "Descansa, trabaja y explora Pucallpa",
  subtitle: "Habitaciones, suites y departamentos con piscina y rooftop.",
  facts: [
    `Desde ${formatPrice(lowestPrice)} la noche`,
    "Wifi de alta velocidad",
    "Factura para empresas",
  ],
  imageAlt: "Alma Host en Pucallpa",
  images: { desktop, mobile },
};
