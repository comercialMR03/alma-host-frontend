import type { Faq } from "@/types/faq";
import { formatTime } from "@/lib/format";
import { site } from "@/lib/site";

export const faqs: Faq[] = [
  {
    question: "¿A qué hora es el ingreso y la salida?",
    answer: `El ingreso es desde las ${formatTime(site.checkIn, "es")} y la salida, hasta las ${formatTime(site.checkOut, "es")}`,
  },
  {
    question: "¿Puedo entrar antes o salir después?",
    answer:
      "Sí, si la habitación está disponible. Puede tener un costo adicional, que te confirmamos por WhatsApp.",
  },
  {
    question: "¿Qué incluye la habitación?",
    answer:
      "Todas tienen cama King, aire acondicionado, agua caliente las 24 horas, wifi y artículos de aseo. También puedes usar la piscina y el rooftop.",
  },
  {
    question: "¿Cómo reservo?",
    answer:
      "Escríbenos por WhatsApp con tus fechas. Te confirmamos la disponibilidad y tu reserva queda asegurada con el adelanto, por transferencia o en efectivo.",
  },
  {
    question: "¿Dan factura?",
    answer: "Sí, emitimos factura electrónica. Solo necesitamos tu RUC.",
  },
  {
    question: "¿Aceptan mascotas?",
    answer:
      "Solo con acuerdo previo. Consúltanos por WhatsApp antes de reservar.",
  },
];
