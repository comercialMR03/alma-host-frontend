import type { Metadata } from "next";
import SectionHeading from "@/components/common/SectionHeading";
import Disclosure from "@/components/ui/Disclosure";
import { Heading, Text } from "@/components/ui/Typography";
import { policies } from "@/data/policies";

export const metadata: Metadata = {
  title: "Políticas",
  description:
    "Políticas de reserva, cancelación, alojamiento y uso de áreas comunes de Alma Host en Pucallpa.",
  alternates: { canonical: "/politicas" },
  openGraph: {
    title: "Políticas | Alma Host",
    description:
      "Políticas de reserva, cancelación, alojamiento y uso de áreas comunes de Alma Host en Pucallpa.",
    url: "/politicas",
  },
};

export default function PoliticasPage() {
  return (
    <main className="bg-cream pb-20 pt-32 md:pb-28 md:pt-40">
      <div className="mx-auto max-w-3xl px-6">
        <SectionHeading
          eyebrow="Alma Host"
          title="Políticas"
          description="Queremos que tu estadía sea cómoda y tranquila. Te pedimos leer estas políticas antes de reservar."
        />

        {/* Índice */}
        <nav
          aria-label="Índice de políticas"
          className="mt-10 flex flex-wrap gap-3"
        >
          {policies.map((policy) => (
            <a
              key={policy.slug}
              href={`#${policy.slug}`}
              className="rounded-full border border-line px-4 py-2 text-xs uppercase tracking-[0.15em] transition-colors hover:bg-sand"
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
