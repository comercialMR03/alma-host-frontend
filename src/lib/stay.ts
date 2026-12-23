import type { CompleteRange, DateRange, IsoDate } from "@/types/stay";
import { formatLongDay, nightsBetween } from "@/lib/dates";
import { formatPrice } from "@/lib/format";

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

const nightsLabel = (nights: number) => plural(nights, "noche", "noches");

/** "del 15 de enero al 18 de enero, 3 noches, 2 personas" */
export function describeStay(range: CompleteRange, guests: number): string {
  const { checkIn, checkOut } = range;
  const nights = nightsLabel(nightsBetween(checkIn, checkOut));
  return `del ${formatLongDay(checkIn)} al ${formatLongDay(checkOut)}, ${nights}, ${guestsLabel(guests)}`;
}

/** "3 noches: S/ 540" */
export function stayTotalLabel(
  range: CompleteRange,
  pricePerNight: number,
): string {
  const nights = nightsBetween(range.checkIn, range.checkOut);
  return `${nightsLabel(nights)}: ${formatPrice(nights * pricePerNight)}`;
}

/** Mensaje de WhatsApp con lo que el huésped haya elegido hasta ahora. */
export function availabilityMessage(
  range: DateRange,
  guests: number,
  roomName?: string,
): string {
  const details = [roomName, isComplete(range) && describeStay(range, guests)]
    .filter(Boolean)
    .join(", ");
  const greeting = "Hola, quisiera consultar disponibilidad en Alma Host";
  return details ? `${greeting}: ${details}.` : `${greeting}.`;
}

/** Pedido de cotización con los datos que se le piden a una empresa. */
export function corporateQuoteMessage(
  range: DateRange,
  guests: number,
): string {
  const stay = isComplete(range) ? describeStay(range, guests) : "";
  return [
    "Hola, quisiera una cotización de Alma Host para mi empresa.",
    "",
    "Razón social:",
    "RUC:",
    "Responsable y cargo:",
    "Correo y teléfono:",
    `Fechas y personas: ${stay}`.trim(),
  ].join("\n");
}
