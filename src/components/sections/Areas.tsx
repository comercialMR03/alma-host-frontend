import Image from "next/image";
import SectionHeading from "@/components/common/SectionHeading";
import { Heading } from "@/components/ui/Typography";
import { getDictionary } from "@/data/dictionary";
import { sections } from "@/lib/routes";

export default async function Areas() {
  const { mainAreas, otherAreas, sectionCopy } = await getDictionary();

  return (
    <section
      id={sections.areas}
      className="scroll-mt-20 bg-white pt-4 pb-14 md:pt-8 md:pb-24"
    >
      <SectionHeading
        title={sectionCopy.areas.title}
        description={sectionCopy.areas.description}
        align="center"
        className="page-gutter gap-3"
      />

      {/* Las dos principales: de borde a borde, con el texto sobre la foto */}
      <ul className="mt-8 grid gap-1.5 md:mt-12 md:grid-cols-2">
        {mainAreas.map((area) => (
          <li key={area.slug}>
            <figure className="relative aspect-4/5 md:aspect-auto md:h-[clamp(30rem,52vw,56rem)]">
              <Image
                src={area.image}
                alt={area.alt}
                fill
                placeholder="blur"
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/75 to-transparent page-gutter pt-28 pb-6 text-cream md:pb-10">
                <Heading as="h3">{area.name}</Heading>
                <p className="mt-1.5 text-lg">{area.description}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <ul className="page-gutter mt-10 grid gap-x-6 gap-y-10 md:mt-16 md:grid-cols-2">
        {otherAreas.map((area) => (
          <li key={area.slug}>
            <figure>
              <div className="relative aspect-3/2 overflow-hidden">
                <Image
                  src={area.image}
                  alt={area.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 768px) 46vw, 100vw"
                  className="object-cover object-[50%_70%]"
                />
              </div>
              <figcaption className="mt-5">
                <Heading as="h3" size="md">
                  {area.name}
                </Heading>
                <p className="mt-1.5 max-w-[42ch] opacity-85">
                  {area.description}
                </p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
