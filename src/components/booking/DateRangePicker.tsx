import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { DateRange, IsoDate } from "@/types/stay";
import MonthGrid from "@/components/booking/MonthGrid";
import { Heading } from "@/components/ui/Typography";
import { addMonths, formatMonth, startOfMonth, todayInLima } from "@/lib/dates";
import { cn } from "@/lib/utils";
import { useDictionary } from "@/components/common/DictionaryProvider";

const arrowClass =
  "absolute top-0 flex h-11 w-11 cursor-pointer items-center justify-center focus-visible:outline-2 focus-visible:outline-cocoa disabled:cursor-default disabled:opacity-30";

interface DateRangePickerProps {
  range: DateRange;
  onSelect: (day: IsoDate) => void;
}

export default function DateRangePicker({
  range,
  onSelect,
}: DateRangePickerProps) {
  const { a11y, lang } = useDictionary();
  const [today] = useState(() => todayInLima());
  const [month, setMonth] = useState(() =>
    startOfMonth(range.checkIn ?? today),
  );

  const months = [month, addMonths(month, 1)];

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={a11y.previousMonth}
        disabled={month <= today}
        onClick={() => setMonth(addMonths(month, -1))}
        className={cn(arrowClass, "left-0")}
      >
        <ChevronLeft aria-hidden="true" strokeWidth={1.5} />
      </button>
      <button
        type="button"
        aria-label={a11y.nextMonth}
        onClick={() => setMonth(addMonths(month, 1))}
        className={cn(arrowClass, "right-0")}
      >
        <ChevronRight aria-hidden="true" strokeWidth={1.5} />
      </button>

      <div className="grid gap-10 md:grid-cols-2">
        {months.map((current, index) => (
          // En celular se muestra un solo mes
          <div key={current} className={cn(index > 0 && "hidden md:block")}>
            <Heading
              as="p"
              size="sm"
              className="flex h-11 items-center justify-center"
            >
              {formatMonth(current, lang)}
            </Heading>
            <MonthGrid
              month={current}
              range={range}
              isDisabled={(day) => day < today}
              onSelect={onSelect}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
