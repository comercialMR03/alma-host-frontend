import type { DateRange, IsoDate } from "@/types/stay";
import {
  dayNumber,
  daysOfMonth,
  formatLongDay,
  leadingBlanks,
} from "@/lib/dates";
import { useDictionary } from "@/components/common/DictionaryProvider";
import { cn } from "@/lib/utils";

interface MonthGridProps {
  month: IsoDate;
  range: DateRange;
  isDisabled: (day: IsoDate) => boolean;
  onSelect: (day: IsoDate) => void;
}

export default function MonthGrid({
  month,
  range,
  isDisabled,
  onSelect,
}: MonthGridProps) {
  const { bookingCopy, lang } = useDictionary();
  const { checkIn, checkOut } = range;

  return (
    <div className="grid grid-cols-7 gap-y-0.5 text-center">
      {bookingCopy.weekdays.map((weekday, index) => (
        <span
          key={index}
          aria-hidden="true"
          className="pb-1 text-sm opacity-80"
        >
          {weekday}
        </span>
      ))}

      {Array.from({ length: leadingBlanks(month) }, (_, index) => (
        <span key={`blank-${index}`} aria-hidden="true" />
      ))}

      {daysOfMonth(month).map((day) => {
        const isEdge = day === checkIn || day === checkOut;
        const isInside =
          checkIn !== null &&
          checkOut !== null &&
          day > checkIn &&
          day < checkOut;

        return (
          <button
            key={day}
            type="button"
            disabled={isDisabled(day)}
            aria-label={formatLongDay(day, lang)}
            aria-pressed={isEdge || isInside}
            onClick={() => onSelect(day)}
            className={cn(
              "h-11 cursor-pointer text-base transition-colors hover:bg-sand focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cocoa disabled:cursor-default disabled:bg-transparent disabled:opacity-35",
              isInside && "bg-sand",
              isEdge && "bg-cocoa text-cream hover:bg-cocoa",
            )}
          >
            {dayNumber(day)}
          </button>
        );
      })}
    </div>
  );
}
