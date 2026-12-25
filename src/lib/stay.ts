import type { CompleteRange, DateRange, IsoDate } from "@/types/stay";
import { formatLongDay, nightsBetween } from "@/lib/dates";
import { formatPrice } from "@/lib/format";
import { fill } from "@/lib/i18n";
import type { Dictionary } from "@/types/dictionary";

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

type StayCopy = Dictionary["stayCopy"];
type MessageCopy = Pick<Dictionary, "lang" | "messages" | "stayCopy">;

const plural = (n: number, text: { one: string; many: string }) =>
  fill(n === 1 ? text.one : text.many, { n });

export const guestsLabel = (copy: StayCopy, guests: number) =>
  plural(guests, copy.guests);

/** "del 15 de enero al 18 de enero, 3 noches, 2 personas" */
export function describeStay(
  { lang, stayCopy }: Pick<MessageCopy, "lang" | "stayCopy">,
  { checkIn, checkOut }: CompleteRange,
  guests: number,
): string {
  const dates = fill(stayCopy.dates, {
    from: formatLongDay(checkIn, lang),
    to: formatLongDay(checkOut, lang),
  });
  const nights = plural(nightsBetween(checkIn, checkOut), stayCopy.nights);
  return `${dates}, ${nights}, ${guestsLabel(stayCopy, guests)}`;
}

/** "3 noches: S/ 540" */
export function stayTotalLabel(
  copy: StayCopy,
  range: CompleteRange,
  pricePerNight: number,
): string {
  const nights = nightsBetween(range.checkIn, range.checkOut);
  return `${plural(nights, copy.nights)}: ${formatPrice(nights * pricePerNight)}`;
}

/** Mensaje de WhatsApp con lo que el huésped haya elegido hasta ahora. */
export function availabilityMessage(
  copy: MessageCopy,
  range: DateRange,
  guests: number,
  roomName?: string,
): string {
  const details = [
    roomName,
    isComplete(range) && describeStay(copy, range, guests),
  ]
    .filter(Boolean)
    .join(", ");
  const greeting = copy.messages.availability;
  return details ? `${greeting}: ${details}.` : `${greeting}.`;
}

/** Pedido de cotización con los datos que se le piden a una empresa. */
export function corporateQuoteMessage(
  copy: MessageCopy,
  range: DateRange,
  guests: number,
): string {
  const { messages } = copy;
  const stay = isComplete(range) ? describeStay(copy, range, guests) : "";
  return [
    messages.quote,
    "",
    ...messages.quoteFields,
    `${messages.quoteStay} ${stay}`.trim(),
  ].join("\n");
}
