import { Heading, Text } from "@/components/ui/Typography";
import { reasons } from "@/data/reasons";
import { sections } from "@/lib/routes";
import Reveal from "@/components/ui/Reveal";

export default function Beneficios() {
  return (
    <section id={sections.beneficios} className="scroll-mt-20 bg-cream">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        {/* Encabezado: título y frase en la misma línea */}
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <Heading className="uppercase tracking-wide">
            ¿Por qué Alma Host?
          </Heading>
          <Text className="max-w-sm">
            Ocho razones por las que empresas y viajeros eligen quedarse con
            nosotros.
          </Text>
        </Reveal>

        {/* Los 8 puntos */}
        <ol className="mt-12 grid grid-cols-2 gap-x-5 gap-y-8 md:mt-16 md:grid-cols-4 md:gap-x-12 md:gap-y-12">
          {reasons.map((reason, index) => (
            <li key={reason} className="border-t border-line pt-4 md:pt-6">
              <Reveal
                delay={index * 0.08}
                className="flex flex-col gap-3 md:gap-4"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-2xl text-taupe md:text-3xl"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-sm leading-snug md:text-base">
                  {reason}
                </span>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
