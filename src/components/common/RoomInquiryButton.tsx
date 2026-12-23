"use client";

import { useStay } from "@/components/booking/StayProvider";
import Button from "@/components/ui/Button";
import { cta } from "@/data/copy";
import { whatsappLink } from "@/lib/whatsapp";
import { availabilityMessage } from "@/lib/stay";

interface RoomInquiryButtonProps {
  roomName: string;
  className?: string;
}

/** Abre WhatsApp con la habitación y, si ya se eligieron, las fechas. */
export default function RoomInquiryButton({
  roomName,
  className,
}: RoomInquiryButtonProps) {
  const { range, guests } = useStay();

  return (
    <Button
      variant="accent"
      size="compact"
      href={whatsappLink(availabilityMessage(range, guests, roomName))}
      external
      className={className}
    >
      {cta.inquireWhatsApp}
    </Button>
  );
}
