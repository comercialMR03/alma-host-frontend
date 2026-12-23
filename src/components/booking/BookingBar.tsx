"use client";

import { useCallback, useState } from "react";
import type { IsoDate } from "@/types/stay";
import DateField from "@/components/booking/DateField";
import DateRangePicker from "@/components/booking/DateRangePicker";
import { fieldClass, fieldLabelClass } from "@/components/booking/field-styles";
import Button from "@/components/ui/Button";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { whatsappLink } from "@/lib/site";
import {
  availabilityMessage,
  describeStay,
  emptyRange,
  guestsLabel,
  isComplete,
  selectDay,
} from "@/lib/stay";

const guestOptions = [1, 2, 3, 4];

interface BookingBarProps {
  /** Datos que se muestran mientras no hay fechas elegidas. */
  facts: string[];
}

export default function BookingBar({ facts }: BookingBarProps) {
  const [range, setRange] = useState(emptyRange);
  const [guests, setGuests] = useState(2);
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);
  const toggle = () => setOpen((prev) => !prev);
  useEscapeKey(open, close);

  const complete = isComplete(range);

  const handleSelect = (day: IsoDate) => {
    const next = selectDay(range, day);
    setRange(next);
    if (isComplete(next)) close();
  };

  return (
    <div className="relative">
      {open && (
        <div
          role="group"
          aria-label="Elige tus fechas"
          className="absolute bottom-0 left-0 z-20 w-full rounded-lg bg-white p-4 text-cocoa md:bottom-full md:mb-2 md:w-195 md:max-w-full md:px-8 md:py-5"
        >
          <DateRangePicker range={range} onSelect={handleSelect} />
          <div className="mt-2 flex items-center justify-between gap-4 text-sm font-medium">
            <p aria-live="polite">
              {range.checkIn && !complete
                ? "Ahora elige la salida."
                : "Elige la llegada."}
            </p>
            <button
              type="button"
              onClick={close}
              className="min-h-11 cursor-pointer underline underline-offset-4"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 rounded-lg bg-white text-cocoa md:grid-cols-4">
        <DateField
          label="Llegada"
          value={range.checkIn}
          expanded={open}
          onClick={toggle}
          className="border-r border-b border-line/70 md:border-b-0"
        />
        <DateField
          label="Salida"
          value={range.checkOut}
          expanded={open}
          onClick={toggle}
          className="border-b border-line/70 md:border-r md:border-b-0"
        />
        <label className={`${fieldClass} col-span-2 md:col-span-1`}>
          <span className={fieldLabelClass}>Huéspedes</span>
          <select
            value={guests}
            onChange={(event) => setGuests(Number(event.target.value))}
            className="-ml-1 w-full cursor-pointer bg-transparent"
          >
            {guestOptions.map((option) => (
              <option key={option} value={option}>
                {guestsLabel(option)}
              </option>
            ))}
          </select>
        </label>
        <Button
          variant="accent"
          size="bar"
          href={
            complete
              ? whatsappLink(availabilityMessage(range, guests))
              : undefined
          }
          external
          onClick={complete ? undefined : () => setOpen(true)}
          className="col-span-2 m-2 rounded-md md:col-span-1"
        >
          Consultar disponibilidad
        </Button>
      </div>

      <div
        aria-live="polite"
        className="mt-3.5 text-sm font-medium md:text-base"
      >
        {complete ? (
          <p className="first-letter:uppercase">
            {describeStay(range, guests)}.
          </p>
        ) : (
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
