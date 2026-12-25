"use client";

import { useStay } from "@/components/booking/StayProvider";
import Button from "@/components/ui/Button";
import { useDictionary } from "@/components/common/DictionaryProvider";
import { whatsappLink } from "@/lib/whatsapp";
import { corporateQuoteMessage } from "@/lib/stay";

/** Abre WhatsApp con el pedido de cotización para empresas. */
export default function QuoteButton({ className }: { className?: string }) {
  const dictionary = useDictionary();
  const { range, guests } = useStay();

  return (
    <Button
      variant="accent"
      size="compact"
      href={whatsappLink(corporateQuoteMessage(dictionary, range, guests))}
      external
      className={className}
    >
      {dictionary.cta.requestQuote}
    </Button>
  );
}
