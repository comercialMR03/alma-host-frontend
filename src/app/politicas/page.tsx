import type { Metadata } from "next";
import SectionHeading from "@/components/common/SectionHeading";
import Disclosure from "@/components/ui/Disclosure";
import { Heading, Text } from "@/components/ui/Typography";
import { a11y, sectionCopy } from "@/data/copy";
import { policies } from "@/data/policies";
import { site } from "@/lib/site";

const copy = sectionCopy.politicas;

export const metadata: Metadata = {
  title: copy.title,
  description: copy.metaDescription,
  alternates: { canonical: "/politicas" },
  openGraph: {
    title: `${copy.title} | ${site.name}`,
    description: copy.metaDescription,
    url: "/politicas",
    // Este bloque reemplaza al general: sin esta línea se comparte sin imagen
    images: ["/opengraph-image.jpg"],
  },
};

export default function PoliticasPage() {
  return (
    <main className="bg-white pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          eyebrow={site.name}
          title={copy.title}
          description={copy.intro}
        />

        {/* Índice */}
        <nav
          aria-label={a11y.policiesIndex}
          className="mt-10 flex flex-wrap gap-3"
        >
          {policies.map((policy) => (
            <a
              key={policy.slug}
              href={`#${policy.slug}`}
              className="border border-cocoa/30 px-4 py-2 first-letter:uppercase transition-colors hover:bg-sand"
            >
              {policy.title.replace("Política de ", "")}
            </a>
          ))}
        </nav>

        {/* Políticas */}
        <div className="mt-14 space-y-16">
          {policies.map((policy) => (
            <section
              key={policy.slug}
              id={policy.slug}
              className="scroll-mt-28"
            >
              <Heading size="md">{policy.title}</Heading>
              {policy.intro && <Text className="mt-3">{policy.intro}</Text>}

              <div className="mt-6 border-t border-cocoa/20">
                {policy.groups.map((group) => (
                  <Disclosure key={group.title} title={group.title}>
                    <ul className="space-y-3">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span aria-hidden="true">—</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </Disclosure>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
