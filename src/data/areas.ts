import { site } from "@/lib/site";
import type { Area } from "@/types/area";
import piscina from "../../public/images/areas/piscina.webp";
import rooftop from "../../public/images/areas/rooftop.webp";
import hall from "../../public/images/areas/hall.webp";
import salonVip from "../../public/images/areas/salon-vip.webp";

// Las dos que van en grande
export const mainAreas: Area[] = [
  {
    slug: "piscina",
    name: "Piscina",
    description: "Entre palmeras y muros verdes, al lado del hall.",
    image: piscina,
    alt: `Piscina de ${site.name} con una palmera y un muro cubierto de plantas`,
  },
  {
    slug: "rooftop",
    name: "Rooftop",
    description: "En el 5.º piso, bajo una pérgola calada como hojas de palma.",
    image: rooftop,
    alt: `Rooftop de ${site.name} al atardecer, con vista a Pucallpa`,
  },
];

export const otherAreas: Area[] = [
  {
    slug: "hall",
    name: "Hall de recepción",
    description: "Luz natural, plantas y sillones para esperar o conversar.",
    image: hall,
    alt: "Hall de recepción con sillones blancos y piso de mármol",
  },
  {
    slug: "salon-vip",
    name: "Salón VIP",
    description: "Para reuniones y capacitaciones, con pantalla y parlantes.",
    image: salonVip,
    alt: "Salón VIP con sillas en filas frente a una pantalla",
  },
];
