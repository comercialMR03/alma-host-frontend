import { site, siteUrl } from "@/lib/site";
import { rooms } from "@/data/rooms";

const prices = rooms.map((room) => room.standardPrice);

export const hotelJsonLd = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: site.name,
  description:
    "Suites y departamentos equipados en Pucallpa, Ucayali. Tarifas corporativas, piscina, rooftop y atención personalizada.",
  url: siteUrl,
  image: `${siteUrl}/opengraph-image.jpg`,
  telephone: site.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle Paita 146",
    addressLocality: "Pucallpa",
    addressRegion: "Ucayali",
    addressCountry: "PE",
  },
  checkinTime: "14:00",
  checkoutTime: "12:00",
  priceRange: `S/ ${Math.min(...prices)} - S/ ${Math.max(...prices)}`,
  currenciesAccepted: "PEN",
  amenityFeature: ["Piscina", "Rooftop", "Wifi", "Salón VIP"].map((name) => ({
    "@type": "LocationFeatureSpecification",
    name,
    value: true,
  })),
  sameAs: [site.instagram, site.facebook],
};
