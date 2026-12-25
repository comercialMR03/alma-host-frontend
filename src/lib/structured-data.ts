import { highestPrice, lowestPrice } from "@/data/room-base";
import { localizedPath } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { site, siteUrl } from "@/lib/site";
import type { Dictionary } from "@/types/dictionary";

export function hotelJsonLd({ lang, seo }: Pick<Dictionary, "lang" | "seo">) {
  return {
    "@context": "https://schema.org",
    "@type": "Hotel",
    "@id": `${siteUrl}/#hotel`,
    name: site.name,
    description: seo.description,
    url: new URL(localizedPath(lang, routes.home), siteUrl).href,
    image: `${siteUrl}/opengraph-image.jpg`,
    telephone: site.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Calle Paita 146",
      addressLocality: "Pucallpa",
      addressRegion: "Ucayali",
      addressCountry: "PE",
    },
    checkinTime: site.checkIn,
    checkoutTime: site.checkOut,
    priceRange: `S/ ${lowestPrice} - S/ ${highestPrice}`,
    currenciesAccepted: "PEN",
    amenityFeature: seo.amenities.map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    sameAs: [site.instagram, site.facebook],
  };
}
