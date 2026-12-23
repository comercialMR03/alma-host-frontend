import { StayProvider } from "@/components/booking/StayProvider";
import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import Destacados from "@/components/sections/Destacados";
import Habitaciones from "@/components/sections/Habitaciones";
import Areas from "@/components/sections/Areas";
import Pucallpa from "@/components/sections/Pucallpa";
import Empresas from "@/components/sections/Empresas";
import Preguntas from "@/components/sections/Preguntas";
import Ubicacion from "@/components/sections/Ubicacion";
import { hotelJsonLd } from "@/lib/structured-data";

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(hotelJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <StayProvider>
        <Hero />
        <Intro />
        <Destacados />
        <Habitaciones />
        <Areas />
        <Pucallpa />
        <Empresas />
      </StayProvider>
      <Preguntas />
      <Ubicacion />
    </main>
  );
}
