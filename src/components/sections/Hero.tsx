import { getImageProps } from "next/image";
import BookingBar from "@/components/booking/BookingBar";
import { Eyebrow } from "@/components/ui/Typography";
import { getDictionary } from "@/data/dictionary";
import { sections } from "@/lib/routes";

export default async function Hero() {
  const { hero } = await getDictionary();

  // Opciones que comparten las dos fotos
  const common = {
    alt: hero.imageAlt,
    sizes: "100vw",
    loading: "eager" as const, // cargar de inmediato
    fetchPriority: "high" as const, // y antes que lo demás
  };

  const desktop = getImageProps({ ...common, src: hero.images.desktop });
  const mobile = getImageProps({ ...common, src: hero.images.mobile });

  return (
    <section
      id={sections.inicio}
      className="relative flex min-h-svh items-end overflow-hidden page-gutter bg-cocoa pt-28 pb-4 text-cream md:pb-11"
    >
      <picture>
        <source media="(min-width: 768px)" srcSet={desktop.props.srcSet} />
        <img
          {...mobile.props}
          alt={mobile.props.alt}
          className="absolute inset-0 h-full w-full object-cover object-[50%_60%]"
        />
      </picture>

      {/* Oscurece arriba (menú) y abajo (título) para que el texto se lea */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(0_0_0/0.62)_0%,rgb(0_0_0/0.18)_22%,rgb(0_0_0/0.2)_40%,rgb(0_0_0/0.6)_68%,rgb(0_0_0/0.7)_100%)]" />

      <div className="relative w-full motion-safe:animate-fade-up">
        <Eyebrow className="mb-3 md:mb-4 md:text-sm">{hero.eyebrow}</Eyebrow>
        <h1 className="max-w-[22ch] text-balance font-display text-[min(2.125rem,8.5vw)] leading-[1.12] uppercase tracking-[0.04em] md:text-[clamp(2.5rem,4.6vw,4.5rem)]">
          {hero.title}
        </h1>
        <p className="mt-3 mb-5 text-lg md:mt-4 md:mb-8 md:text-xl">
          {hero.subtitle}
        </p>
        <BookingBar facts={hero.facts} />
      </div>
    </section>
  );
}
