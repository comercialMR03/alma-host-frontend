import { StayProvider } from "@/components/booking/StayProvider";
import Hero from "@/components/sections/Hero";
import Propuesta from "@/components/sections/Propuesta";
import Beneficios from "@/components/sections/Beneficios";
import Areas from "@/components/sections/Areas";
import Habitaciones from "@/components/sections/Habitaciones";
import Servicios from "@/components/sections/Servicios";
import Corporativo from "@/components/sections/Corporativo";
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
        <Habitaciones />
      </StayProvider>
      <Propuesta />
      <Beneficios />
      <Areas />
      <Servicios />
      <Corporativo />
      <Ubicacion />
    </main>
  );
}
