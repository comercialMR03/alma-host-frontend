const name = "Alma Host";

export const site = {
  name,
  whatsapp: "51943969747",
  phoneDisplay: "+51 943 969 747",
  instagram: "https://instagram.com/almahost.pe",
  facebook: "https://www.facebook.com/profile.php?id=61578317134262",
  address: "Calle Paita N° 146, Pucallpa",
  // En 24 horas: cada idioma le da su formato
  checkIn: "12:00",
  checkOut: "11:00",
  pool: { open: "11:00", close: "21:00" },
  mapsQuery: `${name}, Calle Paita 146, Pucallpa, Perú`,
};

export function mapsSearchUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export const mapsUrl = mapsSearchUrl(site.mapsQuery);

export const siteUrl = "https://almaresidence.pe";

export const isIndexable = process.env.VERCEL_ENV === "production";
