import Image from "next/image";
import type { Room } from "@/types/room";
import Button from "@/components/ui/Button";
import { Heading } from "@/components/ui/Typography";
import RoomPrice from "@/components/common/RoomPrice";
import { cn } from "@/lib/utils";

interface RoomCardProps {
  room: Room;
  onViewMore: () => void;
  className?: string;
}

export default function RoomCard({
  room,
  onViewMore,
  className,
}: RoomCardProps) {
  const [cover] = room.images;

  return (
    <article className={cn("group flex flex-col bg-cream", className)}>
      {/* Foto + etiqueta: también abre el modal */}
      <button
        type="button"
        onClick={onViewMore}
        aria-label={`Ver fotos de ${room.name}`}
        className="relative block w-full cursor-pointer overflow-hidden aspect-4/5 md:aspect-4/3"
      >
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
      </button>

      {/* Contenido */}
      <div className="flex flex-1 flex-col gap-4 p-5 md:p-8">
        <Heading as="h3" size="md">
          {room.name}
        </Heading>

        <p className="text-sm font-light leading-relaxed">
          {room.highlights.join(" · ")}
        </p>

        {/* Precios + botón */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-line pt-5 md:items-end">
          <RoomPrice
            compact
            standardPrice={room.standardPrice}
            corporatePrice={room.corporatePrice}
          />

          <Button
            variant="outline"
            onClick={onViewMore}
            className="shrink-0 whitespace-nowrap max-md:px-4 max-md:tracking-[0.12em]"
          >
            Ver más
          </Button>
        </div>
      </div>
    </article>
  );
}
