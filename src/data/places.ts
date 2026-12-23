import type { Place } from "@/types/place";

export const places: Place[] = [
  {
    slug: "plaza-de-armas",
    name: "Plaza de Armas",
    description:
      "El centro de la ciudad, con la catedral, restaurantes y artesanía cerca.",
    reach: "A menos de 1 km",
    mapsQuery: "Plaza de Armas de Pucallpa",
  },
  {
    slug: "yarinacocha",
    name: "Laguna de Yarinacocha",
    description: "Paseos en bote y atardeceres junto al agua.",
    reach: "A unos 5 km",
    mapsQuery: "Laguna de Yarinacocha, Puerto Callao, Pucallpa",
  },
  {
    slug: "san-francisco",
    name: "Comunidad San Francisco",
    description: "Pueblo shipibo-konibo, conocido por su cerámica y sus telas.",
    reach: "En bote desde Yarinacocha",
    mapsQuery: "Comunidad Nativa San Francisco, Yarinacocha, Ucayali",
  },
];
