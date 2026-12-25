import { site } from "@/lib/site";

export const messages = {
  general: `Hello, I would like information about rooms and rates to book a stay at ${site.name}.`,
  availability: `Hello, I would like to check availability at ${site.name}`,
  quote: `Hello, I would like a quote from ${site.name} for my company.`,
  quoteFields: [
    "Company name:",
    "Tax ID (RUC in Peru):",
    "Contact person and position:",
    "Email and phone:",
  ],
  quoteStay: "Dates and guests:",
};
