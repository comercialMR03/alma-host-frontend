import Image from "next/image";
import type { Room } from "@/types/room";
import Button from "@/components/ui/Button";
import { Heading } from "@/components/ui/Typography";
import { formatPrice } from "@/lib/format";
import { whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

interface RoomCardProps {
  room: Room;
  className?: string;
}

export default function RoomCard({ room, className }: RoomCardProps) {
  const [cover] = room.images;

  return (
    <article className={cn("group flex flex-col bg-cream", className)}>
      {/* Foto + etiqueta */}
      <div className="relative aspect-4/5 overflow-hidden md:aspect-4/3">
        {cover && (
          <Image
            src={cover}
            alt={`${room.name} en Alma Host`}
            fill
            placeholder="blur"
            sizes="(min-width: 768px) 50vw, 85vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1.5 text-[0.65rem] uppercase tracking-[0.2em]">
          {room.tag}
        </span>
      </div>

      {/* Contenido */}
      <div className="flex flex-1 flex-col gap-4 p-6 md:p-8">
        <Heading as="h3" size="md">
          {room.name}
        </Heading>

        <p className="text-sm font-light leading-relaxed">
          {room.highlights.join(" · ")}
        </p>

        {/* Precios + botón */}
        <div className="mt-auto flex items-end justify-between gap-4 border-t border-line pt-5">
          <div className="flex flex-col gap-1">
            <p className="text-xs uppercase tracking-wider">
              <span className="sr-only">Tarifa estándar: </span>
              <s>{formatPrice(room.standardPrice)}</s>
            </p>
            <p className="font-display text-4xl leading-none">
              <span className="sr-only">Tarifa corporativa: </span>
              {formatPrice(room.corporatePrice)}
              <span className="ml-1 font-sans text-xs"> / noche</span>
            </p>
          </div>

          <Button
            href={whatsappLink(
              `Hola, quisiera consultar disponibilidad para la ${room.name} en Alma Host.`,
            )}
            external
          >
            Consultar
          </Button>
        </div>
      </div>
    </article>
  );
}
