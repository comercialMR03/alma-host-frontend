"use client";

import { useStay } from "@/components/booking/StayProvider";
import { useDictionary } from "@/components/common/DictionaryProvider";
import { formatPrice } from "@/lib/format";
import { isComplete, stayTotalLabel } from "@/lib/stay";
import { cn } from "@/lib/utils";

interface RoomPriceProps {
  price: number;
  className?: string;
}

/** Precio por noche y, si ya se eligieron fechas, el total de la estadía. */
export default function RoomPrice({ price, className }: RoomPriceProps) {
  const { roomCopy, stayCopy } = useDictionary();
  const { range } = useStay();

  return (
    <div className={cn("flex flex-col", className)}>
      <p>
        <span className="text-xl font-semibold">{formatPrice(price)}</span>{" "}
        {roomCopy.perNight}
      </p>
      {isComplete(range) && <p>{stayTotalLabel(stayCopy, range, price)}</p>}
    </div>
  );
}
