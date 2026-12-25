import Link from "next/link";
import SectionHeading from "@/components/common/SectionHeading";
import Disclosure from "@/components/ui/Disclosure";
import { getDictionary } from "@/data/dictionary";
import { localizedPath } from "@/lib/i18n";
import { routes, sections } from "@/lib/routes";

export default async function Preguntas() {
  const { faqs, lang, sectionCopy } = await getDictionary();

  return (
    <section
      id={sections.preguntas}
      className="page-gutter grid scroll-mt-20 gap-x-6 gap-y-8 bg-white pt-4 pb-14 md:grid-cols-[5fr_7fr] md:pt-8 md:pb-24"
    >
      <SectionHeading
        title={sectionCopy.preguntas.title}
        description={
          <>
            {sectionCopy.preguntas.policiesLead}{" "}
            <Link
              href={localizedPath(lang, routes.politicas)}
              className="underline underline-offset-4"
            >
              {sectionCopy.preguntas.policiesLink}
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
