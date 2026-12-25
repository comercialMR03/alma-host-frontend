import Image from "next/image";
import QuoteButton from "@/components/common/QuoteButton";
import SectionHeading from "@/components/common/SectionHeading";
import { Heading } from "@/components/ui/Typography";
import { getDictionary } from "@/data/dictionary";
import { sections } from "@/lib/routes";

export default async function Empresas() {
  const { corporate } = await getDictionary();

  return (
    <section
      id={sections.empresas}
      className="scroll-mt-20 bg-cream md:grid md:grid-cols-2"
    >
      <div className="relative aspect-4/5 md:aspect-auto md:min-h-[48rem]">
        <Image
          src={corporate.image}
          alt={corporate.imageAlt}
          fill
          placeholder="blur"
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-[50%_40%]"
        />
      </div>

      <div className="page-gutter py-14 md:self-center md:py-24">
        <SectionHeading
          title={corporate.title}
          description={corporate.description}
          className="gap-3"
        />

        <dl className="mt-8 max-w-xl border-t border-cocoa/20 md:mt-12">
          {corporate.benefits.map((benefit) => (
            <div
              key={benefit.name}
              className="grid gap-x-6 gap-y-1 border-b border-cocoa/20 py-5 lg:grid-cols-[2fr_3fr] lg:items-baseline"
            >
              <dt>
                <Heading as="span" size="sm">
                  {benefit.name}
                </Heading>
              </dt>
              <dd className="opacity-85">{benefit.description}</dd>
            </div>
          ))}
        </dl>

        <QuoteButton className="mt-8 min-h-12 max-md:w-full md:mt-10" />
        <p className="mt-3 max-w-[42ch] opacity-85">{corporate.quoteNote}</p>
      </div>
    </section>
  );
}
