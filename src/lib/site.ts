export const site = {
  name: "Alma Host",
  tagline: "Elegancia que se siente, comodidad que se vive",
  whatsapp: "51943969747",
  instagram: "https://instagram.com/almahost.pe",
  facebook: "https://facebook.com/almahost.pe",
  address: "Calle Paita N° 146, Pucallpa",
};

export function whatsappLink(
  message = "Hola, quisiera recibir información sobre las habitaciones y tarifas para realizar una reserva en Alma Host.",
) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
