import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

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
        <section
          id="inicio"
          className="flex min-h-[80vh] flex-col items-center justify-center gap-6 px-6 text-center"
        >
          <h1 className="font-display text-5xl uppercase tracking-[0.2em] md:text-7xl">
            Alma
          </h1>
          <p className="text-xs uppercase tracking-[0.5em] text-taupe">Host</p>
          <p className="max-w-md italic">
            Elegancia que se siente, comodidad que se vive
          </p>
        </section>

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
