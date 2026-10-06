import Image from "next/image";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/ui/Button";
import { mapsEmbedUrl, mapsUrl, site } from "@/lib/site";
import fachada from "../../../public/images/ubicacion/fachada.webp";
import { sections } from "@/lib/routes";

export default function Ubicacion() {
  return (
    <section
      id={sections.ubicacion}
      className="scroll-mt-20 bg-cream md:grid md:grid-cols-[2fr_3fr]"
    >
      {/* Foto de la fachada */}
      <div className="relative h-80 md:h-auto md:min-h-160">
        <Image
          src={fachada}
          alt="Fachada del edificio Alma Host con su letrero y balcones con plantas"
          fill
          placeholder="blur"
          sizes="(min-width: 768px) 40vw, 100vw"
          className="object-cover object-[center_35%]"
        />
      </div>

      {/* Contenido */}
      <div className="flex flex-col gap-8 px-6 py-16 md:px-16 md:py-24 lg:px-24">
        <SectionHeading eyebrow="Ubicación" title="¿Cómo llegar a Alma Host?" />

        <address className="not-italic">
          <p className="text-lg">{site.address}</p>
          <p className="mt-1 text-sm font-light italic">{site.addressNote}</p>
        </address>

        <div className="aspect-video w-full overflow-hidden bg-sand">
          <iframe
            src={mapsEmbedUrl}
            title="Mapa de ubicación de Alma Host en Pucallpa"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <Button
            href={mapsUrl}
            external
            variant="outline"
            size="lg"
            className="max-sm:w-full max-sm:tracking-[0.15em]"
          >
            Abrir en Google Maps
          </Button>

          <dl className="space-y-1 text-sm">
            <div>
              <dt className="inline">Check-in: </dt>
              <dd className="inline">desde las {site.checkIn}</dd>
            </div>
            <div>
              <dt className="inline">Check-out: </dt>
              <dd className="inline">hasta las {site.checkOut}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
