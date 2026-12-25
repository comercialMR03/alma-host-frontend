import { images } from "@/data/images";
import { lowestPrice } from "@/data/room-base";
import { formatPrice } from "@/lib/format";
import { site } from "@/lib/site";

export const hero = {
  eyebrow: "Boutique stay",
  title: "Rest, work and explore Pucallpa",
  subtitle: "Rooms, suites and apartments with a pool and rooftop.",
  facts: [
    `From ${formatPrice(lowestPrice)} per night`,
    "High-speed Wi-Fi",
    "Invoices for companies",
  ],
  imageAlt: `${site.name} in Pucallpa`,
  images: images.hero,
};
