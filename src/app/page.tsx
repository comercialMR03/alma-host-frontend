import { StayProvider } from "@/components/booking/StayProvider";
import Hero from "@/components/sections/Hero";
import Habitaciones from "@/components/sections/Habitaciones";
import Areas from "@/components/sections/Areas";
import Empresas from "@/components/sections/Empresas";
import Servicios from "@/components/sections/Servicios";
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
        <Areas />
        <Empresas />
      </StayProvider>
      <Servicios />
      <Ubicacion />
    </main>
  );
}
