import LocationMap from "@/components/common/LocationMap";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/ui/Button";
import { Heading, Text } from "@/components/ui/Typography";
import { getDictionary } from "@/data/dictionary";
import { mapsUrl, site } from "@/lib/site";
import { sections } from "@/lib/routes";

export default async function Ubicacion() {
  const { cta, nearby, sectionCopy } = await getDictionary();
  const copy = sectionCopy.ubicacion;

  return (
    <section
      id={sections.ubicacion}
      className="page-gutter scroll-mt-20 bg-white py-14 md:py-24"
    >
      <SectionHeading title={copy.title} align="center" />

      <div className="mt-8 grid gap-x-16 gap-y-10 md:mt-14 lg:grid-cols-[5fr_6fr] lg:items-center">
        <div>
          <Heading as="h3" size="md">
            {copy.subtitle}
          </Heading>
          <Text className="mt-3 max-w-[52ch]">{copy.description}</Text>

          <address className="mt-7 not-italic">
            <p className="font-semibold">{site.address}</p>
            <p>{copy.addressNote}</p>
          </address>

          {/* De más cerca a más lejos */}
          <ol className="mt-9 grid max-w-xl grid-cols-4 text-center max-md:text-sm">
            {nearby.map((place, index) => (
              <li key={place.name} className="relative">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="absolute top-2 right-1/2 w-full border-t-2 border-dotted border-cocoa/50"
                  />
                )}
                <span
                  aria-hidden="true"
                  className="relative mx-auto block size-4 rounded-full bg-cocoa"
                />
                <p className="mt-3 font-semibold">{place.time}</p>
                <p className="opacity-85">{place.name}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 text-sm opacity-80">{copy.note}</p>

          <Button
            href={mapsUrl}
            external
            variant="accent"
            size="compact"
            className="mt-7 min-h-12 max-md:w-full"
          >
            {cta.openMaps}
          </Button>
        </div>

        <figure>
          <LocationMap />
          <figcaption className="mt-2 text-right text-xs opacity-80">
            <a
              href="https://www.openstreetmap.org/copyright"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              {copy.mapCredit}
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
