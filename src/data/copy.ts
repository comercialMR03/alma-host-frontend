import { site } from "@/lib/site";

/** Título y descripción del sitio (buscadores y redes). */
export const seo = {
  title: `${site.name} | Hospedaje premium en Pucallpa`,
  titleTemplate: `%s | ${site.name}`,
  description:
    "Suites y departamentos equipados en Pucallpa, Ucayali. Tarifas corporativas, piscina, rooftop y atención personalizada. Reserva directa por WhatsApp.",
};

/** Textos de botones y enlaces. */
export const cta = {
  reserve: "Reservar",
  reserveWhatsApp: "Reservar por WhatsApp",
  inquireWhatsApp: "Consultar por WhatsApp",
  requestQuote: "Pedir cotización",
  checkAvailability: "Consultar disponibilidad",
  viewDetails: "Ver detalles",
  viewRooms: "Ver habitaciones",
  openMaps: "Abrir en Google Maps",
  backHome: "Volver al inicio",
  close: "Cerrar",
};

/** Textos que solo leen los lectores de pantalla. */
export const a11y = {
  openMenu: "Abrir menú",
  closeMenu: "Cerrar menú",
  chooseDates: "Elige tus fechas",
  previousMonth: "Mes anterior",
  nextMonth: "Mes siguiente",
  previousPhoto: "Foto anterior",
  nextPhoto: "Foto siguiente",
  policiesIndex: "Índice de políticas",
};

/** Barra de reservas. */
export const bookingCopy = {
  checkIn: "Llegada",
  checkOut: "Salida",
  guests: "Huéspedes",
  chooseCheckIn: "Elige la llegada.",
  chooseCheckOut: "Ahora elige la salida.",
};

/** Títulos y descripciones de cada sección. */
export const sectionCopy = {
  habitaciones: {
    title: "Elige tu habitación",
    description:
      "Cuatro opciones, desde una noche de trabajo hasta un viaje en familia.",
    included: "Todas incluyen",
  },
  areas: {
    title: "Piscina y rooftop",
    description:
      "Para refrescarte al volver y ver el atardecer sobre la ciudad.",
  },
  ubicacion: {
    title: "Dónde estamos",
    subtitle: "Tu punto de partida en Pucallpa",
    description:
      "A menos de 1 km de la Plaza de Armas y a unos 5 km de la laguna de Yarinacocha. Desde la laguna salen botes a San Francisco, comunidad shipibo-konibo conocida por su cerámica y sus telas.",
    note: "Distancias en línea recta.",
    facadeAlt: `Fachada de ${site.name} con su letrero y balcones con plantas`,
  },
  preguntas: {
    title: "Preguntas frecuentes",
    policiesLead: "Las condiciones completas están en",
    policiesLink: "nuestras políticas",
  },
  politicas: {
    title: "Políticas",
    metaDescription: `Políticas de reserva, cancelación, alojamiento y uso de áreas comunes de ${site.name} en Pucallpa.`,
    intro:
      "Queremos que tu estadía sea cómoda y tranquila. Te pedimos leer estas políticas antes de reservar.",
  },
};

export const footerCopy = {
  invitation: "Te esperamos en Pucallpa",
  contact: "Contacto",
  explore: "Explora",
  follow: "Síguenos",
  policies: "Políticas",
};

export const notFoundCopy = {
  metaTitle: "Página no encontrada",
  eyebrow: "Página no encontrada",
  title: "Este espacio aún no existe",
  description:
    "Es posible que el enlace esté mal escrito o que la página se haya movido. Te invitamos a volver al inicio o conocer nuestras habitaciones.",
};
