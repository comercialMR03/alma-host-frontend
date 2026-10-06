import type { Metadata } from "next";
import SectionHeading from "@/components/common/SectionHeading";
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

              <div className="mt-6 border-t border-line">
                {policy.groups.map((group) => (
                  <details
                    key={group.title}
                    className="group border-b border-line"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-sm font-medium uppercase tracking-[0.15em] [&::-webkit-details-marker]:hidden">
                      {group.title}
                      <span
                        aria-hidden="true"
                        className="text-xl font-light leading-none transition-transform duration-300 group-open:rotate-45"
                      >
                        +
                      </span>
                    </summary>
                    <ul className="space-y-3 pb-6 text-sm font-light leading-relaxed">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span aria-hidden="true">—</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
