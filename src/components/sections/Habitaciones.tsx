import RoomList from "@/components/common/RoomList";
import SectionHeading from "@/components/common/SectionHeading";
import { sectionCopy } from "@/data/copy";
import { rooms } from "@/data/rooms";
import { sections } from "@/lib/routes";

export default function Habitaciones() {
  return (
    <section
      id={sections.habitaciones}
      className="page-gutter scroll-mt-20 bg-cream pt-10 pb-14 md:py-24"
    >
      <SectionHeading
        title={sectionCopy.habitaciones.title}
        description={sectionCopy.habitaciones.description}
        align="center"
        className="gap-3"
      />

      <RoomList rooms={rooms} />
    </section>
  );
}
