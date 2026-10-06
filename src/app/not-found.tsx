import type { Metadata } from "next";
import Button from "@/components/ui/Button";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { routes, sectionHref, sections } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Página no encontrada",
};

export default function NotFound() {
  return (
    <main className="flex min-h-[80dvh] items-center justify-center bg-cream px-6 pb-20 pt-32 md:pt-40">
      <div className="mx-auto flex max-w-xl flex-col items-center gap-6 text-center">
        <p
          aria-hidden
          className="font-display text-8xl leading-none text-taupe md:text-9xl"
        >
          404
        </p>

        <Eyebrow>Página no encontrada</Eyebrow>

        <Heading as="h1" size="lg">
          Este espacio aún no existe
        </Heading>

        <Text>
          Es posible que el enlace esté mal escrito o que la página se haya
          movido. Te invitamos a volver al inicio o conocer nuestras
          habitaciones.
        </Text>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <Button href={routes.home}>Volver al inicio</Button>
          <Button href={sectionHref(sections.habitaciones)} variant="outline">
            Ver habitaciones
          </Button>
        </div>
      </div>
    </main>
  );
}
