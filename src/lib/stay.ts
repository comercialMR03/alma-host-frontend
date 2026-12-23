import type { CompleteRange, DateRange, IsoDate } from "@/types/stay";
import { formatLongDay, nightsBetween } from "@/lib/dates";

export const emptyRange: DateRange = { checkIn: null, checkOut: null };

export function isComplete(range: DateRange): range is CompleteRange {
  return range.checkIn !== null && range.checkOut !== null;
}

/** El primer toque elige la llegada; el segundo, la salida. */
export function selectDay(range: DateRange, day: IsoDate): DateRange {
  const { checkIn, checkOut } = range;
  const choosingCheckOut = checkIn !== null && checkOut === null;

  if (choosingCheckOut && day > checkIn) return { checkIn, checkOut: day };
  return { checkIn: day, checkOut: null };
}

const plural = (count: number, one: string, many: string) =>
  `${count} ${count === 1 ? one : many}`;

export const guestsLabel = (guests: number) =>
  plural(guests, "persona", "personas");

/** "del 15 de enero al 18 de enero, 3 noches, 2 personas" */
export function describeStay(range: CompleteRange, guests: number): string {
  const { checkIn, checkOut } = range;
  const nights = plural(nightsBetween(checkIn, checkOut), "noche", "noches");
  return `del ${formatLongDay(checkIn)} al ${formatLongDay(checkOut)}, ${nights}, ${guestsLabel(guests)}`;
}

export function availabilityMessage(
  range: CompleteRange,
  guests: number,
): string {
  return `Hola, quisiera consultar disponibilidad en Alma Host ${describeStay(range, guests)}.`;
}
