import Image from "next/image";
import LogoMark from "@/components/common/LogoMark";
import { whatsappLink } from "@/lib/site";
import heroImage from "../../../public/images/hero/hero.webp";
import Button from "@/components/common/Button";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex h-svh min-h-160 items-center justify-center overflow-hidden text-cream"
    >
      {/* Foto de fondo */}
      <Image
        src={heroImage}
        alt="Hall de recepción de Alma Host en Pucallpa"
        fill
        priority
        placeholder="blur"
        sizes="100vw"
        className="object-cover"
      />

      {/* Capa oscura para que el texto se lea */}
      <div className="absolute inset-0 bg-linear-to-b from-cocoa/60 via-cocoa/25 to-cocoa/70" />

      {/* Contenido */}
      <div className="relative z-10 flex flex-col items-center px-6 text-center">
        <LogoMark className="h-24 w-auto md:h-36" />
        <span className="mt-3 pl-[0.7em] text-[0.65rem] uppercase tracking-[0.7em] md:text-xs">
          Host
        </span>

        <h1 className="mt-10 font-display text-4xl uppercase leading-tight tracking-wide md:mt-14 md:text-6xl">
          Vive una experiencia
          <br />
          exclusiva
        </h1>

        <p className="mt-5 text-xs font-light uppercase italic leading-relaxed tracking-[0.25em] md:text-sm">
          Elegancia que se siente, comodidad que se vive
        </p>

        <div className="mt-10 flex w-full flex-col gap-4 sm:w-auto sm:flex-row md:mt-12">
          <Button href={whatsappLink()} external variant="light" size="lg">
            Reservar por WhatsApp
          </Button>
          <Button href="#habitaciones" variant="outline-light" size="lg">
            Ver habitaciones
          </Button>
        </div>
      </div>

      {/* Ubicación abajo */}
      <p className="absolute bottom-8 left-0 right-0 text-center text-[0.65rem] uppercase tracking-[0.4em] opacity-80">
        Pucallpa · Perú
      </p>
    </section>
  );
}
