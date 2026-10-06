import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Propuesta from "@/components/sections/Propuesta";
import Beneficios from "@/components/sections/Beneficios";
import Areas from "@/components/sections/Areas";
import Habitaciones from "@/components/sections/Habitaciones";
import Servicios from "@/components/sections/Servicios";
import Corporativo from "@/components/sections/Corporativo";
import Ubicacion from "@/components/sections/Ubicacion";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Propuesta />
        <Beneficios />
        <Habitaciones />
        <Areas />
        <Servicios />
        <Corporativo />
        <Ubicacion />
      </main>
      <Footer />
    </>
  );
}
