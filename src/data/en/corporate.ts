import { images } from "@/data/images";
import { site } from "@/lib/site";

export const corporate = {
  title: "Host your team",
  description: "For companies and institutions with staff on the road.",
  image: images.facade,
  imageAlt: `${site.name} building, with its sign, balconies and palm trees`,
  benefits: [
    {
      name: "Corporate rate",
      description: "A special nightly price for your company.",
    },
    {
      name: "Invoice",
      description: "Issued in your company's name.",
    },
    {
      name: "Long stays",
      description: "Two-bedroom apartments with a kitchen and washer-dryer.",
    },
    {
      name: "Meetings",
      description: "A room with a screen and speakers in the same building.",
    },
  ],
  quoteNote:
    "WhatsApp will open with the details we need, ready for you to fill in.",
};
