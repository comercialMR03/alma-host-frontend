import type { IsoDate } from "@/types/stay";
import { locales, type Lang } from "@/lib/i18n";

const DAY_MS = 86_400_000;

// Todo se calcula en UTC para que la zona horaria del visitante no mueva el día
const toDate = (iso: IsoDate) => new Date(`${iso}T00:00:00Z`);
const toIso = (date: Date): IsoDate => date.toISOString().slice(0, 10);

const format = (
  iso: IsoDate,
  lang: Lang,
  options: Intl.DateTimeFormatOptions,
) =>
  new Intl.DateTimeFormat(locales[lang], {
    ...options,
    timeZone: "UTC",
  }).format(toDate(iso));

/** La fecha de hoy en Perú, sin importar dónde esté el visitante. */
export function todayInLima(now = new Date()): IsoDate {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Lima" }).format(
    now,
  );
}

export function startOfMonth(iso: IsoDate): IsoDate {
  return `${iso.slice(0, 7)}-01`;
}

export function addMonths(iso: IsoDate, amount: number): IsoDate {
  const date = toDate(startOfMonth(iso));
  date.setUTCMonth(date.getUTCMonth() + amount);
  return toIso(date);
}

export function daysOfMonth(month: IsoDate): IsoDate[] {
  const first = toDate(startOfMonth(month)).getTime();
  const next = toDate(addMonths(month, 1)).getTime();
  return Array.from({ length: (next - first) / DAY_MS }, (_, index) =>
    toIso(new Date(first + index * DAY_MS)),
  );
}

/** Espacios vacíos antes del día 1, con la semana empezando en lunes. */
export function leadingBlanks(month: IsoDate): number {
  return (toDate(startOfMonth(month)).getUTCDay() + 6) % 7;
}

export function nightsBetween(from: IsoDate, to: IsoDate): number {
  return (toDate(to).getTime() - toDate(from).getTime()) / DAY_MS;
}

export const dayNumber = (iso: IsoDate) => Number(iso.slice(8));

export const formatShortDay = (iso: IsoDate, lang: Lang) =>
  format(iso, lang, { weekday: "short", day: "numeric", month: "short" });

export const formatLongDay = (iso: IsoDate, lang: Lang) =>
  format(iso, lang, { day: "numeric", month: "long" });

export function formatMonth(iso: IsoDate, lang: Lang): string {
  const name = format(iso, lang, { month: "long" });
  return `${name.charAt(0).toUpperCase()}${name.slice(1)} ${iso.slice(0, 4)}`;
}
