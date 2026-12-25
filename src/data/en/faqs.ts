import type { Faq } from "@/types/faq";
import { formatTime } from "@/lib/format";
import { site } from "@/lib/site";

export const faqs: Faq[] = [
  {
    question: "What time are check-in and check-out?",
    answer: `Check-in is from ${formatTime(site.checkIn, "en")} and check-out is until ${formatTime(site.checkOut, "en")}.`,
  },
  {
    question: "Can I arrive early or leave late?",
    answer:
      "Yes, if the room is available. There may be an extra charge, which we will confirm on WhatsApp.",
  },
  {
    question: "What does the room include?",
    answer:
      "All rooms have a king bed, air conditioning, 24-hour hot water, Wi-Fi and toiletries. You can also use the pool and rooftop.",
  },
  {
    question: "How do I book?",
    answer:
      "Message us on WhatsApp with your dates. We will confirm availability, and your booking is secured once you pay the deposit by bank transfer or in cash.",
  },
  {
    question: "Do you issue invoices?",
    answer:
      "Yes, we issue Peruvian electronic invoices (factura). We only need your company's RUC, the Peruvian tax ID.",
  },
  {
    question: "Do you accept pets?",
    answer: "Only by prior agreement. Ask us on WhatsApp before you book.",
  },
];
