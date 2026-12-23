import { messages } from "@/data/messages";
import { site } from "@/lib/site";

export function whatsappLink(message: string = messages.general) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
