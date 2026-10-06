import Image from "next/image";
import SectionHeading from "@/components/common/SectionHeading";
import propuestaImage from "../../../public/images/propuesta/propuesta.webp";
import { sections } from "@/lib/routes";

const profiles = [
  { title: "Equipos", subtitle: "comerciales" },
  { title: "Ejecutivos", subtitle: "en viaje de trabajo" },
  { title: "Turismo", subtitle: "corporativo y familiar" },
];

export default function Propuesta() {
  return (
    <section id={sections.propuesta} className="scroll-mt-20 bg-sand">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1fr_420px] md:gap-x-20 md:gap-y-12 md:py-32">
        {/* 1. Encabezado */}
        <SectionHeading
          eyebrow="Nuestra propuesta"
          title="Comodidad, productividad y bienestar en equilibrio"
          description="En Alma Host entendemos las necesidades del viajero corporativo moderno. Espacios completamente equipados, atención personalizada y tarifas competitivas."
          className="md:self-end"
        />

        {/* 2. Foto en arco */}
        <div className="relative mx-auto aspect-4/5 w-full max-w-xs overflow-hidden rounded-t-full md:col-start-2 md:row-span-2 md:row-start-1 md:max-w-none md:self-center">
          <Image
            src={propuestaImage}
            alt="Habitación de Alma Host con cama king y ventanal hacia los árboles"
            fill
            placeholder="blur"
            sizes="(min-width: 768px) 420px, 320px"
            className="object-cover"
          />
        </div>

        {/* 3. Perfiles */}
        <ul className="border-t border-line md:grid md:grid-cols-3 md:self-start">
          {profiles.map((profile) => (
            <li
              key={profile.title}
              className="flex items-baseline justify-between border-b border-line py-4 md:flex-col md:items-start md:gap-1 md:border-b-0 md:border-r md:px-6 md:py-6 md:first:pl-0 md:last:border-r-0"
            >
              <span className="font-display text-2xl">{profile.title}</span>
              <span className="text-xs md:text-sm">{profile.subtitle}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
