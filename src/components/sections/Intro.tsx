import GrowingLine from "@/components/ui/GrowingLine";
import Reveal from "@/components/ui/Reveal";
import { Heading } from "@/components/ui/Typography";
import { intro } from "@/data/intro";

/** Presentación breve entre la portada y las habitaciones. */
export default function Intro() {
  return (
    <section className="page-gutter bg-white py-9 md:pt-[4.25rem] md:pb-[5.5rem]">
      <Reveal className="flex flex-col items-center text-center">
        {/* La línea mide lo mismo que el título */}
        <div className="flex flex-col">
          <Heading className="text-[min(1.5rem,5.7vw)] leading-none font-normal tracking-[0.03em] md:text-[2.5rem] md:leading-none">
            {intro.title}
          </Heading>
          <GrowingLine from="center" className="mt-3 flex-none md:mt-3.5" />
        </div>
        <p className="mt-5 max-w-[47rem] font-light text-pretty md:mt-[2.3rem] md:text-[1.1rem] md:leading-normal">
          {intro.description}
        </p>
      </Reveal>
    </section>
  );
}
