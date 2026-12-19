import { getImageProps } from "next/image";
import heroDesktop from "../../../public/images/hero/hero.webp";
import heroMobile from "../../../public/images/hero/hero-mobile.webp";
import LogoMark from "@/components/common/LogoMark";
import { whatsappLink } from "@/lib/site";
import Button from "@/components/ui/Button";
import { sections, sectionHref } from "@/lib/routes";

export default function Hero() {
  // Opciones que comparten las dos fotos
  const common = {
    alt: "Alma Host en Pucallpa",
    sizes: "100vw",
    loading: "eager" as const, // cargar de inmediato
    fetchPriority: "high" as const, // y antes que lo demás
  };

  // Foto de computadora: solo necesito su "srcSet"
  const desktop = getImageProps({ ...common, src: heroDesktop });

  // Foto de celular
  const mobile = getImageProps({ ...common, src: heroMobile });

  return (
    <section
      id={sections.inicio}
      className="relative flex h-svh min-h-160 items-end justify-center overflow-hidden pb-16 text-cream md:items-center md:pb-0"
    >
      {/* Foto de fondo */}
      <picture>
        <source media="(min-width: 768px)" srcSet={desktop.props.srcSet} />
        <img
          {...mobile.props}
          alt={mobile.props.alt}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </picture>

      {/* Capa oscura para que el texto se lea */}
      <div className="absolute inset-0 bg-linear-to-b from-cocoa/50 via-cocoa/20 to-cocoa/80 md:from-cocoa/60 md:via-cocoa/25 md:to-cocoa/70" />

      {/* Contenido */}
      <div className="relative z-10 flex w-full flex-col items-center px-6 text-center md:w-auto">
        <div className="flex flex-col items-center motion-safe:animate-fade-up">
          <LogoMark className="h-24 w-auto md:h-36" />
          <span className="mt-3 pl-[0.7em] text-[0.65rem] uppercase tracking-[0.7em] md:text-xs">
            Host
          </span>
        </div>

        <div className="mt-10 motion-safe:animate-fade-up [animation-delay:150ms] md:mt-14">
          <h1 className="font-display text-4xl uppercase leading-tight tracking-wider md:text-6xl">
            Vive una experiencia
            <br />
            exclusiva
          </h1>
        </div>

        <div className="mt-5 motion-safe:animate-fade-up [animation-delay:300ms]">
          <p className="text-xs font-light uppercase italic leading-relaxed tracking-[0.25em] md:text-sm">
            Elegancia que se siente,
            <br className="md:hidden" /> comodidad que se vive
          </p>
        </div>

        <div className="mt-10 flex w-full flex-col gap-4 motion-safe:animate-fade-up [animation-delay:450ms] sm:w-auto sm:flex-row md:mt-12">
          <Button href={whatsappLink()} external variant="light" size="lg">
            Reservar por WhatsApp
          </Button>
          <Button
            href={sectionHref(sections.habitaciones)}
            variant="outline-light"
            size="lg"
            className="hidden sm:inline-flex"
          >
            Ver habitaciones
          </Button>
        </div>
      </div>

      {/* Ubicación abajo */}
      <p className="hidden md:block absolute bottom-8 left-0 right-0 text-center text-[0.65rem] uppercase tracking-[0.4em] opacity-80">
        Pucallpa · Perú
      </p>
    </section>
  );
}
