import { locales, type Lang } from "@/lib/i18n";

// Mismo formato en los dos idiomas: "S/ 180"
const priceFormatter = new Intl.NumberFormat("es-PE", {
  style: "currency",
  currency: "PEN",
  maximumFractionDigits: 0,
});

export function formatPrice(amount: number) {
  return priceFormatter.format(amount);
}

/** "21:00" es "9:00 p. m." en español y "9:00 PM" en inglés. */
export function formatTime(time: string, lang: Lang) {
  return new Intl.DateTimeFormat(locales[lang], {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  }).format(new Date(`2000-01-01T${time}:00Z`));
}
