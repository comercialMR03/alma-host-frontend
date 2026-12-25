import { images } from "@/data/images";
import { lowestPrice } from "@/data/room-base";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

export const hero = {
  eyebrow: "Hospedaje boutique",
  title: "Descansa, trabaja y explora Pucallpa",
  subtitle: "Habitaciones, suites y departamentos con piscina y rooftop.",
  facts: [
    `Desde ${formatPrice(lowestPrice)} la noche`,
    "Wifi de alta velocidad",
    "Factura para empresas",
  ],
  imageAlt: `${site.name} en Pucallpa`,
  images: images.hero,
};
