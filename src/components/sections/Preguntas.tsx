import Link from "next/link";
import SectionHeading from "@/components/common/SectionHeading";
import Disclosure from "@/components/ui/Disclosure";
import { faqs } from "@/data/faqs";
import { routes, sections } from "@/lib/routes";

export default function Preguntas() {
  return (
    <section
      id={sections.preguntas}
      className="page-gutter grid scroll-mt-20 gap-x-6 gap-y-8 bg-cream py-14 md:grid-cols-[5fr_7fr] md:py-24"
    >
      <SectionHeading
        title="Preguntas frecuentes"
        description={
          <>
            Las condiciones completas están en{" "}
            <Link
              href={routes.politicas}
              className="underline underline-offset-4"
            >
              nuestras políticas
            </Link>
            .
          </>
        }
        className="gap-3"
      />

      <div className="border-t border-cocoa/20">
        {faqs.map((faq) => (
          <Disclosure key={faq.question} title={faq.question}>
            <p className="max-w-[60ch] text-lg">{faq.answer}</p>
          </Disclosure>
        ))}
      </div>
    </section>
  );
}
