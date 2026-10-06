"use client";

import { useRef, useState } from "react";
import type { Room } from "@/types/room";
import RoomCard from "@/components/common/RoomCard";
import { cn } from "@/lib/utils";
import RoomModal from "@/components/common/RoomModal";

interface RoomCarouselProps {
  rooms: Room[];
}

export default function RoomCarousel({ rooms }: RoomCarouselProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<Room | null>(null);

  // Detecta qué tarjeta está más cerca del inicio del carrusel
  const handleScroll = () => {
    const list = listRef.current;
    if (!list) return;

    const items = Array.from(list.children) as HTMLElement[];
    const start = items[0]?.offsetLeft ?? 0;

    let closest = 0;
    let minDistance = Infinity;
    items.forEach((item, index) => {
      const distance = Math.abs(item.offsetLeft - start - list.scrollLeft);
      if (distance < minDistance) {
        minDistance = distance;
        closest = index;
      }
    });

    setActive(closest);
  };

  // Lleva el carrusel a la tarjeta del puntito tocado
  const goTo = (index: number) => {
    const list = listRef.current;
    const item = list?.children[index] as HTMLElement | undefined;
    const first = list?.children[0] as HTMLElement | undefined;
    if (!list || !item || !first) return;

    list.scrollTo({
      left: item.offsetLeft - first.offsetLeft,
      behavior: "smooth",
    });
  };

  return (
    <>
      <ul
        ref={listRef}
        onScroll={handleScroll}
        className="relative mt-12 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-4 scrollbar-none md:mx-auto md:mt-16 md:grid md:max-w-6xl md:grid-cols-2 md:gap-10 md:overflow-visible md:pb-0"
      >
        {rooms.map((room) => (
          <li key={room.slug} className="w-[85%] shrink-0 snap-start md:w-auto">
            <RoomCard
              room={room}
              className="h-full"
              onViewMore={() => setSelected(room)}
            />
          </li>
        ))}
      </ul>

      {/* Puntitos: solo en celular */}
      <div className="mt-6 flex justify-center gap-1 md:hidden">
        {rooms.map((room, index) => (
          <button
            key={room.slug}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Ver ${room.name}`}
            aria-current={active === index}
            className="flex h-6 min-w-6 cursor-pointer items-center justify-center"
          >
            <span
              className={cn(
                "block h-2 rounded-full transition-all duration-300",
                active === index ? "w-6 bg-cocoa" : "w-2 bg-line",
              )}
            />
          </button>
        ))}
      </div>
      <RoomModal room={selected} onClose={() => setSelected(null)} />
    </>
  );
}
