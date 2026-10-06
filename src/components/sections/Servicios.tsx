import SectionHeading from "@/components/common/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { services } from "@/data/services";
import { sections } from "@/lib/routes";

export default function Servicios() {
  return (
    <section
      id={sections.servicios}
      className="scroll-mt-20 bg-cocoa px-6 pt-16 text-cream md:pt-24"
    >
      {/* El arco */}
      <div className="mx-auto max-w-3xl rounded-t-full border border-b-0 border-cream/30 px-6 pb-14 pt-20 md:px-16 md:pb-20 md:pt-28">
        <SectionHeading
          align="center"
          title={
            <span className="uppercase tracking-wide">Nuestros servicios</span>
          }
          description={
            <span className="italic">
              Todo lo necesario para una estadía cómoda y placentera.
            </span>
          }
        />

        <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-16 md:grid-cols-4">
          {services.map(({ name, description, Icon }, index) => (
            <li key={name}>
              <Reveal
                delay={index * 0.1}
                className="flex flex-col items-center gap-4 text-center"
              >
                <span className="flex h-20 w-20 items-center justify-center rounded-full border border-cream/30">
                  <Icon size={32} strokeWidth={1.25} aria-hidden="true" />
                </span>
                <h3 className="text-xs font-medium uppercase tracking-[0.2em]">
                  {name}
                </h3>
                <p className="text-xs font-light leading-relaxed text-cream/70 md:text-sm">
                  {description}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
