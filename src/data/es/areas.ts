import { images } from "@/data/images";
import { formatTime } from "@/lib/format";
import { site } from "@/lib/site";
import type { Area } from "@/types/area";

const { open, close } = site.pool;

// Las dos que van en grande
export const mainAreas: Area[] = [
  {
    slug: "piscina",
    name: "Piscina",
    description: `Entre palmeras y muros verdes, al lado del hall. De ${formatTime(open, "es")} a ${formatTime(close, "es")}, solo para huéspedes.`,
    image: images.areas.pool,
    alt: `Piscina de ${site.name} con una palmera y un muro cubierto de plantas`,
  },
  {
    slug: "rooftop",
    name: "Rooftop",
    description: "En el 5.º piso, bajo una pérgola calada como hojas de palma.",
    image: images.areas.rooftop,
    alt: `Rooftop de ${site.name} al atardecer, con vista a Pucallpa`,
  },
];

export const otherAreas: Area[] = [
  {
    slug: "hall",
    name: "Hall de recepción",
    description: "Luz natural, plantas y sillones para esperar o conversar.",
    image: images.areas.hall,
    alt: "Hall de recepción con sillones blancos y piso de mármol",
  },
  {
    slug: "salon-vip",
    name: "Salón VIP",
    description:
      "Se alquila para reuniones, capacitaciones, cenas corporativas y celebraciones. Con pantalla y parlantes.",
    image: images.areas.salonVip,
    alt: "Salón VIP con sillas en filas frente a una pantalla",
  },
];
