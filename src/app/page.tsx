import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Propuesta from "@/components/sections/Propuesta";
import Beneficios from "@/components/sections/Beneficios";
import Habitaciones from "@/components/sections/Habitaciones";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Propuesta />
        <Beneficios />
        <Habitaciones />
      </main>
      <Footer />
    </>
  );
}
