"use client";

import { useStay } from "@/components/booking/StayProvider";
import Button from "@/components/ui/Button";
import { whatsappLink } from "@/lib/site";
import { corporateQuoteMessage } from "@/lib/stay";

/** Abre WhatsApp con el pedido de cotización para empresas. */
export default function QuoteButton({ className }: { className?: string }) {
  const { range, guests } = useStay();

  return (
    <Button
      variant="accent"
      size="compact"
      href={whatsappLink(corporateQuoteMessage(range, guests))}
      external
      className={className}
    >
      Pedir cotización
    </Button>
  );
}
