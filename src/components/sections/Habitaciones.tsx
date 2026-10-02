import SectionHeading from "@/components/common/SectionHeading";
import RoomCard from "@/components/common/RoomCard";
import { rooms } from "@/data/rooms";

export default function Habitaciones() {
  return (
    <section id="habitaciones" className="scroll-mt-20 bg-sand py-20 md:py-28">
      <SectionHeading
        align="center"
        eyebrow="Habitaciones"
        title="Espacios pensados para quedarse"
        description="Cuatro formatos, todos con cama king, agua caliente y wifi."
        className="px-6"
      />

      <ul className="mt-12 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-4 scrollbar-width:none md:mx-auto md:mt-16 md:grid md:max-w-6xl md:grid-cols-2 md:gap-10 md:overflow-visible md:pb-0">
        {rooms.map((room) => (
          <li key={room.slug} className="w-[85%] shrink-0 snap-start md:w-auto">
            <RoomCard room={room} className="h-full" />
          </li>
        ))}
      </ul>

      <p className="mt-6 text-center text-xs font-light italic md:hidden">
        Desliza para ver las {rooms.length} habitaciones
      </p>
    </section>
  );
}
