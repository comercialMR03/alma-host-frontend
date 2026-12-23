import GrowingLine from "@/components/ui/GrowingLine";
import Reveal from "@/components/ui/Reveal";
import { Heading } from "@/components/ui/Typography";
import { intro } from "@/data/intro";

/** Presentación breve entre la portada y las habitaciones. */
export default function Intro() {
  return (
    <section className="page-gutter bg-white py-12 md:py-20">
      <Reveal className="flex flex-col items-center text-center">
        {/* La línea mide lo mismo que el título */}
        <div className="flex flex-col">
          <Heading className="font-normal md:text-[2.375rem]">
            {intro.title}
          </Heading>
          <GrowingLine from="center" className="mt-3 flex-none md:mt-4" />
        </div>
        <p className="mt-6 max-w-[50rem] text-pretty leading-relaxed md:mt-9 md:text-lg md:leading-relaxed">
          {intro.description}
        </p>
      </Reveal>
    </section>
  );
}
