import type { Area } from "@/types/area";
import piscina from "../../public/images/areas/piscina.webp";
import rooftop from "../../public/images/areas/rooftop.webp";
import hall from "../../public/images/areas/hall.webp";
import salonVip from "../../public/images/areas/salon-vip.webp";

export const areas: Area[] = [
  {
    slug: "piscina",
    name: "Piscina",
    description: "Un oasis de calma rodeado de naturaleza.",
    image: piscina,
    alt: "Piscina de Alma Host rodeada de palmeras",
  },
  {
    slug: "rooftop",
    name: "Rooftop",
    description: "En el 5.º piso, con atardeceres inolvidables sobre Pucallpa.",
    image: rooftop,
    alt: "Rooftop de Alma Host al atardecer bajo una pérgola de diseño",
  },
  {
    slug: "hall",
    name: "Hall de recepción",
    description: "Luz natural, diseño moderno y una bienvenida acogedora.",
    image: hall,
    alt: "Hall de recepción con sillones blancos y piso de mármol",
  },
  {
    slug: "salon-vip",
    name: "Salón VIP",
    description: "Un espacio versátil para reuniones y momentos especiales.",
    image: salonVip,
    alt: "Salón VIP con mesas de madera y sillas tapizadas",
  },
];
