import { site } from "@/lib/site";

/** Mensajes que se envían por WhatsApp. */
export const messages = {
  general: `Hola, quisiera recibir información sobre las habitaciones y tarifas para realizar una reserva en ${site.name}.`,
  availability: `Hola, quisiera consultar disponibilidad en ${site.name}`,
  quote: `Hola, quisiera una cotización de ${site.name} para mi empresa.`,
  quoteFields: [
    "Razón social:",
    "RUC:",
    "Responsable y cargo:",
    "Correo y teléfono:",
  ],
  quoteStay: "Fechas y personas:",
};
