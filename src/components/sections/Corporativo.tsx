import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/ui/Button";
import { rooms } from "@/data/rooms";
import { formatPrice } from "@/lib/format";
import { whatsappLink } from "@/lib/site";
import { sections } from "@/lib/routes";

const requirements = [
  "Razón social",
  "Número de RUC",
  "Nombre y cargo del responsable de la reserva",
  "Correo y teléfono de contacto",
];

const corporateMessage =
  "Hola, quisiera solicitar la tarifa corporativa de Alma Host para mi empresa.";

export default function Corporativo() {
  return (
    <section id={sections.corporativo} className="scroll-mt-20 bg-sand">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[2fr_3fr] md:gap-x-16 md:gap-y-10 md:py-28">
        {/* 1. Encabezado */}
        <SectionHeading
          eyebrow="Empresas"
          title="Tarifas corporativas"
          description="Tarifas exclusivas para empresas, corporaciones e instituciones que alojan a su personal, ejecutivos o visitantes."
          className="md:self-end"
        />

        {/* 2. Precios */}
        <div className="md:col-start-2 md:row-span-2 md:row-start-1 md:self-center">
          {/* Computadora: tabla */}
          <table className="hidden w-full bg-cream md:table">
            <caption className="sr-only">Tarifas por noche en soles</caption>
            <thead className="bg-taupe text-cream">
              <tr className="text-xs uppercase tracking-[0.2em]">
                <th scope="col" className="px-8 py-5 text-left font-normal">
                  Habitación
                </th>
                <th scope="col" className="px-8 py-5 text-right font-normal">
                  Estándar
                </th>
                <th scope="col" className="px-8 py-5 text-right font-normal">
                  Corporativa
                </th>
              </tr>
            </thead>
            <tbody>
              {rooms.map((room) => (
                <tr
                  key={room.slug}
                  className="border-b border-line last:border-b-0"
                >
                  <th
                    scope="row"
                    className="px-8 py-6 text-left font-display text-2xl font-normal"
                  >
                    {room.name}
                  </th>
                  <td className="px-8 py-6 text-right">
                    <s>{formatPrice(room.standardPrice)}</s>
                  </td>
                  <td className="px-8 py-6 text-right text-lg font-semibold">
                    {formatPrice(room.corporatePrice)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Celular: tarjetas */}
          <ul className="flex flex-col gap-3 md:hidden">
            {rooms.map((room) => (
              <li
                key={room.slug}
                className="flex items-center justify-between gap-4 bg-cream px-5 py-4"
              >
                <span className="font-display text-xl">{room.name}</span>
                <span className="flex shrink-0 flex-col items-end">
                  <s className="text-xs">
                    <span className="sr-only">Tarifa estándar: </span>
                    {formatPrice(room.standardPrice)}
                  </s>
                  <span className="text-lg font-semibold">
                    <span className="sr-only">Tarifa corporativa: </span>
                    {formatPrice(room.corporatePrice)}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Requisitos + botón */}
        <div className="flex flex-col gap-8 md:self-start">
          <div>
            <p className="text-xs uppercase tracking-[0.2em]">
              Para acceder a este beneficio
            </p>
            <ul className="mt-4 space-y-2 text-sm font-light">
              {requirements.map((requirement) => (
                <li key={requirement} className="flex gap-3">
                  <span aria-hidden="true">—</span>
                  {requirement}
                </li>
              ))}
            </ul>
          </div>

          <Button
            href={whatsappLink(corporateMessage)}
            external
            size="lg"
            className="self-start max-md:w-full max-md:tracking-[0.15em]"
          >
            Solicitar tarifa corporativa
          </Button>
        </div>
      </div>
    </section>
  );
}
