import HighlightIcon from "@/components/common/HighlightIcon";
import GrowingLine from "@/components/ui/GrowingLine";
import Reveal from "@/components/ui/Reveal";
import { Heading } from "@/components/ui/Typography";
import { highlights } from "@/data/highlights";

/** Cuatro razones para quedarse, con un dibujo cada una. */
export default function Destacados() {
  return (
    <section className="page-gutter bg-sand py-8 md:py-20">
      <Reveal className="flex flex-col items-center text-center">
        <Heading size="md" className="tracking-[0.03em] md:text-[2.375rem]">
          {highlights.title}
        </Heading>
        <GrowingLine from="center" className="mt-3 w-20 flex-none md:mt-5" />
      </Reveal>

      <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-6 text-center md:mt-14 lg:grid-cols-4 lg:gap-x-10">
        {highlights.items.map((item) => (
          <li key={item.icon} className="flex flex-col items-center">
            <HighlightIcon name={item.icon} className="h-14 md:h-24" />
            <h3 className="mt-2 font-display text-lg leading-tight md:mt-6 md:text-2xl">
              {item.name}
            </h3>
            <p className="mt-1 max-w-[28ch] text-sm leading-snug text-balance md:mt-2 md:text-lg md:leading-relaxed">
              {item.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
