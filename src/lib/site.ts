export const site = {
  name: "Alma Host",
  tagline: "Elegancia que se siente, comodidad que se vive",
  whatsapp: "51943969747",
  phoneDisplay: "+51 943 969 747",
  instagram: "https://instagram.com/almahost.pe",
  facebook: "https://facebook.com/almahost.pe",
  address: "Calle Paita N° 146, Pucallpa",
  addressNote: "Por el nuevo ingreso del hospital",
  checkIn: "2:00 p. m.",
  checkOut: "12:00 p. m.",
  mapsQuery: "Alma Host, Calle Paita 146, Pucallpa, Perú",
};

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`;

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`;

export function whatsappLink(
  message = "Hola, quisiera recibir información sobre las habitaciones y tarifas para realizar una reserva en Alma Host.",
) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const isIndexable = process.env.NEXT_PUBLIC_INDEXABLE === "true";
