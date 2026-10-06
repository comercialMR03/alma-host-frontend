import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { Heading, Text } from "@/components/ui/Typography";
import { areas } from "@/data/areas";
import { sections } from "@/lib/routes";

export default function Areas() {
  return (
    <section id={sections.areas} className="scroll-mt-20 bg-cream md:flex">
      {/* Franja con el título: horizontal en celular, vertical en computadora */}
      <div className="flex items-center justify-center bg-taupe px-6 py-8 text-cream md:w-40 md:shrink-0 md:py-0">
        <Heading className="whitespace-nowrap uppercase tracking-[0.08em] md:rotate-180 md:text-7xl md:[writing-mode:vertical-rl]">
          Áreas comunes
        </Heading>
      </div>

      {/* Contenido */}
      <div className="flex-1 px-6 py-12 md:px-16 md:py-24 lg:px-24">
        <Text className="block md:hidden max-w-md">
          Espacios compartidos para descansar, reunirse y disfrutar del
          atardecer en Pucallpa.
        </Text>

        <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 md:mx-auto md:mt-0 md:max-w-4xl md:gap-x-10 md:gap-y-14">
          {areas.map((area, index) => (
            <li key={area.slug} className="group even:mt-10 md:even:mt-24">
              <Reveal delay={index * 0.1}>
                <figure>
                  <div className="relative aspect-3/4 overflow-hidden md:aspect-4/5">
                    <Image
                      src={area.image}
                      alt={area.alt}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 768px) 35vw, 45vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <figcaption className="mt-3 md:mt-5">
                    <Heading as="h3" size="md" className="text-xl">
                      {area.name}
                    </Heading>
                    <Text size="sm" className="mt-1 hidden md:block">
                      {area.description}
                    </Text>
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
