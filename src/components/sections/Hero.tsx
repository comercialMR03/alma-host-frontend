import { getImageProps } from "next/image";
import BookingBar from "@/components/booking/BookingBar";
import { hero } from "@/data/hero";
import { sections } from "@/lib/routes";

export default function Hero() {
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
      className="relative flex min-h-svh items-end overflow-hidden bg-cocoa px-4 pt-28 pb-4 text-cream md:px-[4.5vw] md:pb-11"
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
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(30_17_11/0.62)_0%,rgb(30_17_11/0.18)_22%,rgb(30_17_11/0.2)_40%,rgb(30_17_11/0.76)_68%,rgb(30_17_11/0.86)_100%)]" />

      <div className="relative w-full motion-safe:animate-fade-up">
        <h1 className="max-w-[19ch] text-balance font-display text-[2.625rem] leading-[1.04] tracking-tight md:text-[clamp(3rem,5.6vw,5.25rem)]">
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
