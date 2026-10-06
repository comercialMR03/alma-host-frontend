import SectionHeading from "@/components/common/SectionHeading";
import RoomCarousel from "@/components/common/RoomCarousel";
import { rooms } from "@/data/rooms";
import { sections } from "@/lib/routes";

export default function Habitaciones() {
  return (
    <section
      id={sections.habitaciones}
      className="scroll-mt-20 bg-sand py-20 md:py-28"
    >
      <SectionHeading
        align="center"
        eyebrow="Habitaciones"
        title="Espacios pensados para quedarse"
        description="Cuatro formatos, todos con cama king, agua caliente y wifi."
        className="px-6"
      />

      <RoomCarousel rooms={rooms} />
    </section>
  );
}
