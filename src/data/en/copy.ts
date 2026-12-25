import { site } from "@/lib/site";

export const seo = {
  title: `${site.name} | Boutique stay in Pucallpa, Peru`,
  titleTemplate: `%s | ${site.name}`,
  description:
    "Rooms, suites and apartments with a pool and rooftop, 4 minutes by car from the Plaza de Armas in Pucallpa, Peru.",
  imageAlt: `Pool at ${site.name} among palm trees, next to the logo and a line in Spanish that means "Your place in the Peruvian jungle. Boutique stay in Pucallpa"`,
  amenities: ["Swimming pool", "Rooftop", "Wi-Fi", "VIP Room"],
};

export const cta = {
  reserve: "Book now",
  reserveWhatsApp: "Book on WhatsApp",
  inquireWhatsApp: "Ask on WhatsApp",
  requestQuote: "Request a quote",
  checkAvailability: "Check availability",
  viewDetails: "View details",
  viewRooms: "View rooms",
  openMaps: "Open in Google Maps",
  backHome: "Back to home",
  close: "Close",
};

export const a11y = {
  openMenu: "Open menu",
  closeMenu: "Close menu",
  chooseDates: "Choose your dates",
  previousMonth: "Previous month",
  nextMonth: "Next month",
  previousPhoto: "Previous photo",
  nextPhoto: "Next photo",
  policiesIndex: "Policy index",
  chooseLanguage: "Language",
};

export const bookingCopy = {
  checkIn: "Check-in",
  checkOut: "Check-out",
  guests: "Guests",
  chooseDate: "Select date",
  chooseCheckIn: "Choose your check-in date.",
  chooseCheckOut: "Now choose your check-out date.",
  weekdays: ["M", "T", "W", "T", "F", "S", "S"],
};

export const stayCopy = {
  dates: "from {from} to {to}",
  nights: { one: "{n} night", many: "{n} nights" },
  guests: { one: "{n} guest", many: "{n} guests" },
};

export const roomCopy = {
  specs: {
    camas: "Beds",
    banos: "Baths",
    cocina: "Kitchen",
    ademas: "Also",
  },
  perNight: "per night",
  viewPhotos: "View photos of {name}",
  viewDetailsOf: "of {name}",
  photoAlt: "{name}, photo {n} of {total}",
  viewPhoto: "View photo {n}",
  showAll: "Show all {n} amenities",
  showLess: "Show less",
};

export const sectionCopy = {
  habitaciones: {
    title: "Choose your room",
    description: "Four options, from a one-night work trip to a family stay.",
    included: "All include",
  },
  areas: {
    title: "Pool and rooftop",
    description:
      "Cool off when you get back and watch the sun set over the city.",
  },
  ubicacion: {
    title: "Where we are",
    subtitle: "Your starting point in Pucallpa",
    description:
      "We are 4 minutes from the Plaza de Armas, the main square, and 15 from Lake Yarinacocha. Boats leave the lake for San Francisco, a Shipibo-Konibo community known for its pottery and textiles.",
    addressNote: "By the new hospital entrance",
    note: "Approximate times by car.",
    mapCredit: "© OpenStreetMap contributors",
  },
  preguntas: {
    title: "Frequently asked questions",
    policiesLead: "You can read the full terms in",
    policiesLink: "our policies",
  },
  politicas: {
    title: "Policies",
    metaDescription: `Booking, cancellation, accommodation and common area policies at ${site.name} in Pucallpa, Peru.`,
    intro:
      "We want your stay to be comfortable and relaxed. Please read these policies before you book.",
  },
};

export const mapCopy = {
  label: `Illustrated map: ${site.name}, the Plaza de Armas, the Clock Tower, the airport and Lake Yarinacocha`,
  square: "Plaza de Armas",
  clock: "Clock Tower",
  airport: "Airport",
  lagoon: "Yarinacocha",
  boat: "San Francisco, by boat",
};

export const footerCopy = {
  tagline: "Elegance you can feel, comfort you can live in",
  contact: "Contact",
  explore: "Explore",
  follow: "Follow us",
  policies: "Policies",
};

export const notFoundCopy = {
  metaTitle: "Page not found",
  eyebrow: "Page not found",
  title: "This space doesn't exist yet",
  description:
    "The link may be misspelled or the page may have moved. You can go back to the home page or take a look at our rooms.",
};
