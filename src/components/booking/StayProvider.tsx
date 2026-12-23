"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { DateRange } from "@/types/stay";
import { emptyRange } from "@/lib/stay";

interface StayContextValue {
  range: DateRange;
  setRange: (range: DateRange) => void;
  guests: number;
  setGuests: (guests: number) => void;
}

const StayContext = createContext<StayContextValue | null>(null);

/** Comparte las fechas y los huéspedes entre la portada y las habitaciones. */
export function StayProvider({ children }: { children: ReactNode }) {
  const [range, setRange] = useState(emptyRange);
  const [guests, setGuests] = useState(2);

  return (
    <StayContext value={{ range, setRange, guests, setGuests }}>
      {children}
    </StayContext>
  );
}

export function useStay() {
  const stay = useContext(StayContext);
  if (!stay) throw new Error("useStay debe usarse dentro de StayProvider");
  return stay;
}
