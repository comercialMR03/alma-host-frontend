import type { StaticImageData } from "next/image";

export interface Room {
  slug: string;
  name: string;
  tag: string;
  highlights: string[];
  standardPrice: number;
  corporatePrice: number;
  amenities: string[];
  images: StaticImageData[];
}
