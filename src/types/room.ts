import type { StaticImageData } from "next/image";

export interface Room {
  slug: string;
  name: string;
  tag: string;
  description: string;
  /** Fotos de la tarjeta: una o dos. */
  featured: StaticImageData[];
  /** Lo que cambia de una habitación a otra, siempre en el mismo orden. */
  specs: { camas: string; banos: string; cocina: string; ademas: string };
  standardPrice: number;
  amenities: string[];
  images: StaticImageData[];
}
