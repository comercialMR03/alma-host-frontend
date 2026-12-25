import { site } from "@/lib/site";

/** Título y descripción del sitio (buscadores y redes). */
export const seo = {
  title: `${site.name} | Hospedaje boutique en Pucallpa`,
  titleTemplate: `%s | ${site.name}`,
  description:
    "Habitaciones, suites y departamentos con piscina y rooftop, a 4 minutos en auto de la Plaza de Armas de Pucallpa.",
  imageAlt: `Piscina de ${site.name} entre palmeras, junto al logo y el texto "Tu lugar en la selva peruana. Hospedaje boutique en Pucallpa"`,
  /** Servicios que se declaran a los buscadores. */
  amenities: ["Piscina", "Rooftop", "Wifi", "Salón VIP"],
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
  chooseLanguage: "Idioma",
};

/** Barra de reservas. */
export const bookingCopy = {
  checkIn: "Llegada",
  checkOut: "Salida",
  guests: "Huéspedes",
  chooseDate: "Elige la fecha",
  chooseCheckIn: "Elige la llegada.",
  chooseCheckOut: "Ahora elige la salida.",
  /** De lunes a domingo. */
  weekdays: ["L", "M", "M", "J", "V", "S", "D"],
};

/** Fechas, noches y personas. Lo que va entre llaves se completa solo. */
export const stayCopy = {
  dates: "del {from} al {to}",
  nights: { one: "{n} noche", many: "{n} noches" },
  guests: { one: "{n} persona", many: "{n} personas" },
};

/** Tarjeta, detalle y galería de cada habitación. */
export const roomCopy = {
  specs: {
    camas: "Camas",
    banos: "Baños",
    cocina: "Cocina",
    ademas: "Además",
  },
  perNight: "por noche",
  viewPhotos: "Ver fotos de {name}",
  viewDetailsOf: "de {name}",
  photoAlt: "{name}, foto {n} de {total}",
  viewPhoto: "Ver foto {n}",
  showAll: "Ver las {n} comodidades",
  showLess: "Ver menos",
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
      "A 4 minutos de la Plaza de Armas y a 15 de la laguna de Yarinacocha. Desde la laguna salen botes a San Francisco, comunidad shipibo-konibo conocida por su cerámica y sus telas.",
    addressNote: "Por el nuevo ingreso del hospital",
    note: "Tiempos aproximados en auto.",
    mapCredit: "© colaboradores de OpenStreetMap",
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

/** Nombres dentro del mapa ilustrado. */
export const mapCopy = {
  label: `Mapa ilustrado: ${site.name}, la Plaza de Armas, el Reloj Público, el aeropuerto y la laguna de Yarinacocha`,
  square: "Plaza de Armas",
  clock: "Reloj Público",
  airport: "Aeropuerto",
  lagoon: "Yarinacocha",
  boat: "San Francisco, en bote",
};

export const footerCopy = {
  tagline: "Elegancia que se siente, comodidad que se vive",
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
