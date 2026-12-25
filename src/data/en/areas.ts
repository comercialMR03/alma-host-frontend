import { images } from "@/data/images";
import { formatTime } from "@/lib/format";
import { site } from "@/lib/site";
import type { Area } from "@/types/area";

const { open, close } = site.pool;

export const mainAreas: Area[] = [
  {
    slug: "piscina",
    name: "Pool",
    description: `Among palm trees and green walls, next to the lobby. From ${formatTime(open, "en")} to ${formatTime(close, "en")}, guests only.`,
    image: images.areas.pool,
    alt: `Pool at ${site.name} with a palm tree and a wall covered in plants`,
  },
  {
    slug: "rooftop",
    name: "Rooftop",
    description: "On the 5th floor, under a pergola cut like palm leaves.",
    image: images.areas.rooftop,
    alt: `Rooftop at ${site.name} at sunset, overlooking Pucallpa`,
  },
];

export const otherAreas: Area[] = [
  {
    slug: "hall",
    name: "Lobby",
    description: "Natural light, plants and armchairs to wait or chat.",
    image: images.areas.hall,
    alt: "Lobby with white armchairs and a marble floor",
  },
  {
    slug: "salon-vip",
    name: "VIP Room",
    description:
      "Available to rent for meetings, training sessions, corporate dinners and celebrations. With a screen and speakers.",
    image: images.areas.salonVip,
    alt: "VIP Room with rows of chairs facing a screen",
  },
];
