import Image from "next/image";
import logoCream from "../../../public/images/logo/logo-cream.webp";
import logoCocoa from "../../../public/images/logo/logo-cocoa.webp";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const variants = {
  cream: logoCream, // para fondos oscuros
  cocoa: logoCocoa, // para fondos claros
};

type LogoProps = {
  variant?: keyof typeof variants;
  className?: string;
  sizes?: string;
  alt?: string;
  priority?: boolean; // true si está visible al cargar la página
};

/**
 * Logo oficial "ALMA HOST" completo.
 * El ancho se controla con className (el alto se ajusta solo).
 */
export default function Logo({
  variant = "cream",
  className,
  sizes = "(min-width: 768px) 320px, 224px",
  alt = site.name,
  priority = false,
}: LogoProps) {
  return (
    <Image
      src={variants[variant]}
      alt={alt}
      sizes={sizes}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      className={cn("h-auto", className)}
    />
  );
}
