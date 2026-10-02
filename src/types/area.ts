import type { StaticImageData } from "next/image";

export interface Area {
  slug: string;
  name: string;
  description: string;
  image: StaticImageData;
  alt: string;
}
