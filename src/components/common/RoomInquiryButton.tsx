"use client";

import { useStay } from "@/components/booking/StayProvider";
import Button from "@/components/ui/Button";
import { whatsappLink } from "@/lib/site";
import { availabilityMessage } from "@/lib/stay";
import { cn } from "@/lib/utils";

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
      href={whatsappLink(availabilityMessage(range, guests, roomName))}
      external
      className={cn(
        "rounded-md px-6 text-sm tracking-normal normal-case",
        className,
      )}
    >
      Consultar por WhatsApp
    </Button>
  );
}
