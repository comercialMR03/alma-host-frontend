import { Check } from "lucide-react";
import RoomList from "@/components/common/RoomList";
import SectionHeading from "@/components/common/SectionHeading";
import { getDictionary } from "@/data/dictionary";
import { sections } from "@/lib/routes";

export default async function Habitaciones() {
  const { includedInAll, rooms, sectionCopy } = await getDictionary();

  return (
    <section
      id={sections.habitaciones}
      className="page-gutter scroll-mt-20 bg-white pt-8 pb-14 md:py-24"
    >
      <SectionHeading
        title={sectionCopy.habitaciones.title}
        description={sectionCopy.habitaciones.description}
        align="center"
        className="gap-2 md:gap-3"
      />

      <div className="mx-auto mt-4 max-w-4xl md:mt-10">
        <h3 className="text-center font-semibold md:text-lg">
          {sectionCopy.habitaciones.included}
        </h3>
        <ul className="mt-2 grid grid-cols-2 gap-x-4 gap-y-0.5 text-[0.9375rem] md:mt-5 md:grid-cols-[repeat(4,auto)] md:justify-between md:gap-x-8 md:gap-y-3 md:text-base">
          {includedInAll.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <Check
                size={18}
                strokeWidth={1.75}
                aria-hidden="true"
                className="shrink-0 text-brick"
              />
              {item}
            </li>
          ))}
        </ul>
      </div>

      <RoomList rooms={rooms} />
    </section>
  );
}
