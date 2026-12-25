import Image from "next/image";
import type { Room } from "@/types/room";
import RoomInquiryButton from "@/components/common/RoomInquiryButton";
import RoomPrice from "@/components/common/RoomPrice";
import Button from "@/components/ui/Button";
import { Heading } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";
import { useDictionary } from "@/components/common/DictionaryProvider";
import { fill } from "@/lib/i18n";

// Siempre en el mismo orden, para comparar
const specKeys = ["camas", "banos", "cocina", "ademas"] as const;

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
  const { cta, roomCopy } = useDictionary();

  return (
    <article className={cn("flex flex-col", className)}>
      {/* Las fotos también abren el detalle */}
      <button
        type="button"
        onClick={onViewMore}
        aria-label={fill(roomCopy.viewPhotos, { name: room.name })}
        className="flex h-60 w-full cursor-pointer gap-1.5 overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cocoa md:h-[clamp(22rem,38vw,36rem)]"
      >
        {room.featured.map((image, index) => (
          <span key={image.src} className="relative h-full flex-1">
            <Image
              src={image}
              alt={index === 0 ? room.name : ""}
              fill
              placeholder="blur"
              sizes="(min-width: 768px) 55vw, 100vw"
              className="object-cover object-[50%_70%]"
            />
          </span>
        ))}
      </button>

      <div className="mt-5 flex flex-1 flex-col gap-4">
        <div className="flex flex-col gap-x-8 gap-y-1.5 lg:flex-row lg:items-baseline lg:justify-between">
          <Heading as="h3" size="md">
            {room.name}
          </Heading>
          <RoomPrice
            price={room.standardPrice}
            className="shrink-0 lg:text-right"
          />
        </div>

        <p className="text-lg font-semibold text-balance">{room.description}</p>

        {/* Mismas filas en todas, para comparar de un vistazo */}
        <dl className="max-w-md">
          {specKeys.map((key) => (
            <div
              key={key}
              className="grid grid-cols-[5.5rem_1fr] border-t border-cocoa/20 py-1.5"
            >
              <dt className="opacity-75">{roomCopy.specs[key]}</dt>
              <dd>{room.specs[key]}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <RoomInquiryButton
          roomName={room.name}
          className="px-4 whitespace-nowrap max-sm:grow sm:px-6"
        />
        <Button
          variant="outline"
          size="compact"
          onClick={onViewMore}
          className="px-4 whitespace-nowrap max-sm:grow sm:px-6"
        >
          <span>
            {cta.viewDetails}
            <span className="sr-only">
              {" "}
              {fill(roomCopy.viewDetailsOf, { name: room.name })}
            </span>
          </span>
        </Button>
      </div>
    </article>
  );
}
