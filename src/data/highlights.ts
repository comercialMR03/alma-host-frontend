import type { Highlight } from "@/types/highlight";

export const highlights: { title: string; items: Highlight[] } = {
  title: "Hecho para quedarte",
  items: [
    {
      icon: "cafe",
      name: "Como en casa",
      description: "Suites y departamentos con cocina para preparar lo tuyo.",
    },
    {
      icon: "piscina",
      name: "Piscina y rooftop",
      description: "Un chapuzón al volver y el atardecer desde el quinto piso.",
    },
    {
      icon: "laptop",
      name: "Listo para trabajar",
      description: "Wifi de alta velocidad y factura para tu empresa.",
    },
    {
      icon: "ubicacion",
      name: "Cerca del centro",
      description:
        "A 4 minutos en auto de la Plaza de Armas y sus restaurantes.",
    },
  ],
};
