import type { Metadata } from "next";
import { StayProvider } from "@/components/booking/StayProvider";
import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import Destacados from "@/components/sections/Destacados";
import Habitaciones from "@/components/sections/Habitaciones";
import Areas from "@/components/sections/Areas";
import Empresas from "@/components/sections/Empresas";
import Preguntas from "@/components/sections/Preguntas";
import Ubicacion from "@/components/sections/Ubicacion";
import { getDictionary } from "@/data/dictionary";
import { routes } from "@/lib/routes";
import { alternatesFor } from "@/lib/seo";
import { hotelJsonLd } from "@/lib/structured-data";

export async function generateMetadata(): Promise<Metadata> {
  const { lang } = await getDictionary();
  return { alternates: alternatesFor(lang, routes.home) };
}

export default async function Home() {
  const jsonLd = hotelJsonLd(await getDictionary());

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <StayProvider>
        <Hero />
        <Intro />
        <Destacados />
        <Habitaciones />
        <Areas />
        <Empresas />
      </StayProvider>
      <Ubicacion />
      <Preguntas />
    </main>
  );
}
