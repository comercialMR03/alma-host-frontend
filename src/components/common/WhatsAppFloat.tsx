"use client";

import { FaWhatsapp } from "react-icons/fa6";
import { useScrolled } from "@/hooks/useScrolled";
import { useDictionary } from "@/components/common/DictionaryProvider";
import { whatsappLink } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export default function WhatsAppFloat() {
  const { cta, messages } = useDictionary();
  const visible = useScrolled(600);

  return (
    <a
      href={whatsappLink(messages.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={cta.reserveWhatsApp}
      tabIndex={visible ? 0 : -1}
      className={cn(
        "fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-brick text-white shadow-lg shadow-black/25 transition-all duration-500 hover:bg-cocoa focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cocoa md:bottom-8 md:right-8 md:h-16 md:w-16",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <FaWhatsapp className="h-7 w-7 md:h-8 md:w-8" />
    </a>
  );
}
