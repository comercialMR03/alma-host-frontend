import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
import { Heading } from "@/components/ui/Typography";
import { places } from "@/data/places";
import { mapsSearchUrl } from "@/lib/site";
import { sections } from "@/lib/routes";

export default function Pucallpa() {
  return (
    <section
      id={sections.pucallpa}
      className="page-gutter scroll-mt-20 bg-cocoa py-14 text-cream md:py-24"
    >
      <SectionHeading
        title="Conoce Pucallpa"
        description="Selva, laguna y arte shipibo, con Alma Host como punto de partida."
        className="gap-3"
      />

      <ul className="mt-8 border-t border-cream/25 md:mt-12">
        {places.map((place) => (
          <li key={place.slug} className="border-b border-cream/25">
            <a
              href={mapsSearchUrl(place.mapsQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid gap-x-8 gap-y-2 py-7 transition-opacity hover:opacity-80 md:grid-cols-[5fr_4fr_3fr] md:items-baseline md:py-10"
            >
              <Heading as="h3" className="text-balance">
                {place.name}
              </Heading>
              <p className="max-w-[38ch] text-lg text-cream/85">
                {place.description}
              </p>
              <p className="flex items-center gap-2 text-lg md:justify-end">
                {place.reach}
                <ArrowUpRight
                  size={20}
                  strokeWidth={1.5}
                  aria-label="Abrir en Google Maps"
                  className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </p>
            </a>
          </li>
        ))}
      </ul>

      <p className="mt-5 text-cream/75">
        Distancias en línea recta desde Alma Host.
      </p>
    </section>
  );
}
