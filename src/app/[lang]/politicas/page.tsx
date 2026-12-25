import type { Metadata } from "next";
import SectionHeading from "@/components/common/SectionHeading";
import Disclosure from "@/components/ui/Disclosure";
import { Heading, Text } from "@/components/ui/Typography";
import { getDictionary } from "@/data/dictionary";
import { localizedPath } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { alternatesFor } from "@/lib/seo";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { lang, sectionCopy, seo } = await getDictionary();
  const copy = sectionCopy.politicas;

  return {
    title: copy.title,
    description: copy.metaDescription,
    alternates: alternatesFor(lang, routes.politicas),
    openGraph: {
      title: `${copy.title} | ${site.name}`,
      description: copy.metaDescription,
      url: localizedPath(lang, routes.politicas),
      // Este bloque reemplaza al general: sin esta línea se comparte sin imagen
      images: [{ url: "/opengraph-image.jpg", alt: seo.imageAlt }],
    },
  };
}

export default async function PoliticasPage() {
  const { a11y, policies, sectionCopy } = await getDictionary();
  const copy = sectionCopy.politicas;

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
              className="border border-cocoa/30 px-4 py-2 transition-colors hover:bg-sand"
            >
              {policy.shortTitle}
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
