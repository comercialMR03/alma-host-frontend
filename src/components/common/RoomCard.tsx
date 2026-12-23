import Image from "next/image";
import type { Room } from "@/types/room";
import RoomInquiryButton from "@/components/common/RoomInquiryButton";
import RoomPrice from "@/components/common/RoomPrice";
import { Heading } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";
import { cta } from "@/data/copy";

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
  return (
    <article className={cn("flex flex-col", className)}>
      {/* Las fotos también abren el detalle */}
      <button
        type="button"
        onClick={onViewMore}
        aria-label={`Ver fotos de ${room.name}`}
        className="flex h-72 w-full cursor-pointer gap-1.5 overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cocoa md:h-[clamp(22rem,38vw,36rem)]"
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

      <div className="mt-5 flex flex-1 flex-col gap-x-8 gap-y-2 lg:flex-row lg:justify-between">
        <div>
          <Heading as="h3" size="md">
            {room.name}
          </Heading>
          <p className="mt-1.5 max-w-[42ch] opacity-85">{room.description}</p>
        </div>
        <RoomPrice
          price={room.standardPrice}
          className="shrink-0 lg:mt-1 lg:text-right"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
        <RoomInquiryButton roomName={room.name} />
        <button
          type="button"
          onClick={onViewMore}
          aria-label={`${cta.viewDetails} de ${room.name}`}
          className="min-h-11 cursor-pointer font-semibold underline underline-offset-4 transition-opacity hover:opacity-70"
        >
          {cta.viewDetails}
        </button>
      </div>
    </article>
  );
}
