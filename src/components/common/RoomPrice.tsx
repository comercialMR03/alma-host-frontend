import { formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";

interface RoomPriceProps {
  standardPrice: number;
  corporatePrice: number;
  compact?: boolean;
}

export default function RoomPrice({
  standardPrice,
  corporatePrice,
  compact = false,
}: RoomPriceProps) {
  return (
    <div className="flex flex-col gap-1">
      <p
        className={cn(
          "text-xs uppercase tracking-wider",
          compact && "max-md:hidden",
        )}
      >
        <span className="sr-only">Tarifa estándar: </span>
        <s>{formatPrice(standardPrice)}</s>
      </p>
      <p
        className={cn(
          "whitespace-nowrap font-display leading-none",
          compact ? "text-2xl md:text-4xl" : "text-4xl",
        )}
      >
        <span className="sr-only">Tarifa corporativa: </span>
        {formatPrice(corporatePrice)}
        <span className="ml-1 font-sans text-xs"> / noche</span>
      </p>
    </div>
  );
}
