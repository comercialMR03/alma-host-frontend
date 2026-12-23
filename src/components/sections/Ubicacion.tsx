import Image from "next/image";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/ui/Button";
import { cta, sectionCopy } from "@/data/copy";
import { mapsEmbedUrl, mapsUrl, site } from "@/lib/site";
import { sections } from "@/lib/routes";
import fachada from "../../../public/images/ubicacion/fachada.webp";

export default function Ubicacion() {
  return (
    <section
      id={sections.ubicacion}
      className="scroll-mt-20 bg-sand pt-14 md:pt-24"
    >
      <div className="page-gutter flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          title={sectionCopy.ubicacion.title}
          description={`${site.address}. ${site.addressNote}.`}
          className="gap-3"
        />
        <Button
          href={mapsUrl}
          external
          variant="accent"
          size="compact"
          className="min-h-12 md:shrink-0"
        >
          {cta.openMaps}
        </Button>
      </div>

      <div className="mt-8 grid gap-1.5 md:mt-12 md:h-[clamp(28rem,42vw,44rem)] md:grid-cols-[2fr_3fr]">
        <div className="relative aspect-4/5 md:aspect-auto">
          <Image
            src={fachada}
            alt={sectionCopy.ubicacion.facadeAlt}
            fill
            placeholder="blur"
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover object-[50%_35%]"
          />
        </div>
        <iframe
          src={mapsEmbedUrl}
          title={sectionCopy.ubicacion.mapTitle}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-96 w-full border-0 md:h-full"
        />
      </div>
    </section>
  );
}
