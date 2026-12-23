import RoomList from "@/components/common/RoomList";
import SectionHeading from "@/components/common/SectionHeading";
import { rooms } from "@/data/rooms";
import { sections } from "@/lib/routes";

export default function Habitaciones() {
  return (
    <section
      id={sections.habitaciones}
      className="page-gutter scroll-mt-20 bg-cream py-14 md:py-24"
    >
      <SectionHeading
        title="Elige tu habitación"
        description="Todas con cama King, aire acondicionado, agua caliente y wifi."
        align="center"
        className="gap-3"
      />

      <RoomList rooms={rooms} />
    </section>
  );
}
