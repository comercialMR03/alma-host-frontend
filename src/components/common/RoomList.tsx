"use client";

import { useState } from "react";
import type { Room } from "@/types/room";
import RoomCard from "@/components/common/RoomCard";
import RoomModal from "@/components/common/RoomModal";

// Mosaico: angosta y ancha en la primera fila, al revés en la segunda
const spans = [
  "md:col-span-5",
  "md:col-span-7",
  "md:col-span-7",
  "md:col-span-5",
];

export default function RoomList({ rooms }: { rooms: Room[] }) {
  const [selected, setSelected] = useState<Room | null>(null);

  return (
    <>
      <ul className="mt-6 grid gap-x-6 gap-y-14 md:mt-12 md:grid-cols-12 md:gap-y-20">
        {rooms.map((room, index) => (
          <li key={room.slug} className={spans[index % spans.length]}>
            <RoomCard
              room={room}
              className="h-full"
              onViewMore={() => setSelected(room)}
            />
          </li>
        ))}
      </ul>
      <RoomModal room={selected} onClose={() => setSelected(null)} />
    </>
  );
}
