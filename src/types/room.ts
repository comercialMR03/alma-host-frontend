import type { StaticImageData } from "next/image";

export interface Room {
  slug: string;
  name: string;
  tag: string;
  description: string;
  /** Fotos de la tarjeta: una o dos. */
  featured: StaticImageData[];
  highlights: string[];
  standardPrice: number;
  amenities: string[];
  images: StaticImageData[];
}
