import type { Dictionary } from "@/types/dictionary";
import { mainAreas, otherAreas } from "./areas";
import * as copy from "./copy";
import { corporate } from "./corporate";
import { faqs } from "./faqs";
import { hero } from "./hero";
import { highlights } from "./highlights";
import { intro } from "./intro";
import { messages } from "./messages";
import { navItems } from "./navigation";
import { nearby } from "./places";
import { policies } from "./policies";
import { includedInAll, rooms } from "./rooms";

/** Mismos textos que en español: si falta alguno, TypeScript avisa. */
export const en: Dictionary = {
  lang: "en",
  ...copy,
  corporate,
  faqs,
  hero,
  highlights,
  includedInAll,
  intro,
  mainAreas,
  messages,
  navItems,
  nearby,
  otherAreas,
  policies,
  rooms,
};
