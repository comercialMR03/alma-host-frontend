import { CalendarDays } from "lucide-react";
import type { IsoDate } from "@/types/stay";
import { useDictionary } from "@/components/common/DictionaryProvider";
import { formatShortDay } from "@/lib/dates";
import { fieldClass, fieldLabelClass } from "@/components/booking/field-styles";
import { cn } from "@/lib/utils";

interface DateFieldProps {
  label: string;
  value: IsoDate | null;
  expanded: boolean;
  onClick: () => void;
  className?: string;
}

export default function DateField({
  label,
  value,
  expanded,
  onClick,
  className,
}: DateFieldProps) {
  const { bookingCopy, lang } = useDictionary();

  return (
    <button
      type="button"
      aria-expanded={expanded}
      onClick={onClick}
      className={cn(fieldClass, "relative cursor-pointer text-left", className)}
    >
      <span className={fieldLabelClass}>{label}</span>
      <span>
        {value ? formatShortDay(value, lang) : bookingCopy.chooseDate}
      </span>
      <CalendarDays
        aria-hidden="true"
        strokeWidth={1.5}
        className="absolute top-1/2 right-5 hidden size-5 -translate-y-1/2 sm:block"
      />
    </button>
  );
}
