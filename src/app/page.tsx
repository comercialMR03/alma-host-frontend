import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Propuesta from "@/components/sections/Propuesta";

const sections = [
  { id: "habitaciones", title: "Habitaciones" },
  { id: "areas", title: "Áreas comunes" },
  { id: "servicios", title: "Servicios" },
  { id: "corporativo", title: "Tarifas corporativas" },
  { id: "ubicacion", title: "Cómo llegar" },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Propuesta />
        {sections.map((s) => (
          <section
            key={s.id}
            id={s.id}
            className="flex min-h-[60vh] scroll-mt-20 items-center justify-center border-t border-line px-6"
          >
            <h2 className="font-display text-3xl uppercase tracking-widest">
              {s.title}
            </h2>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
