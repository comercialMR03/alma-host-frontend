import type { Lang } from "@/lib/i18n";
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

/** Todos los textos en español. De aquí sale el tipo que cumple el inglés. */
export const es = {
  lang: "es" as Lang,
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
