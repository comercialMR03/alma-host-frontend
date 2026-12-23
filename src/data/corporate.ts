import { site } from "@/lib/site";
import image from "../../public/images/habitaciones/apartamento-familiar/02.webp";

export const corporate = {
  title: "Hospeda a tu equipo",
  description:
    "Para empresas e instituciones con personal de viaje en Pucallpa.",
  image,
  imageAlt: `Sala de un departamento de ${site.name} con luz de la tarde`,
  benefits: [
    {
      name: "Tarifa corporativa",
      description: "Un precio especial por noche para tu empresa.",
    },
    {
      name: "Factura",
      description: "A nombre de tu empresa.",
    },
    {
      name: "Estadías largas",
      description: "Departamentos de dos dormitorios con cocina y lava-seca.",
    },
    {
      name: "Reuniones",
      description: "Salón con pantalla y parlantes en el mismo local.",
    },
  ],
  quoteNote:
    "Se abrirá WhatsApp con los datos que necesitamos, listos para completar.",
};
