import { formatPrice } from "@/lib/format";

interface RoomPriceProps {
  standardPrice: number;
  corporatePrice: number;
}

export default function RoomPrice({
  standardPrice,
  corporatePrice,
}: RoomPriceProps) {
  return (
    <div className="flex flex-col gap-1">
      <p className="text-xs uppercase tracking-wider">
        <span className="sr-only">Tarifa estándar: </span>
        <s>{formatPrice(standardPrice)}</s>
      </p>
      <p className="font-display text-4xl leading-none">
        <span className="sr-only">Tarifa corporativa: </span>
        {formatPrice(corporatePrice)}
        <span className="ml-1 font-sans text-xs"> / noche</span>
      </p>
    </div>
  );
}
