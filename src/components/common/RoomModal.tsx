"use client";

import { useEffect, useRef } from "react";
import { Check, X } from "lucide-react";
import type { Room } from "@/types/room";
import Button from "@/components/ui/Button";
import { Eyebrow, Heading } from "@/components/ui/Typography";
import RoomGallery from "@/components/common/RoomGallery";
import RoomPrice from "@/components/common/RoomPrice";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { whatsappLink } from "@/lib/site";

interface RoomModalProps {
  room: Room | null;
  onClose: () => void;
}

export default function RoomModal({ room, onClose }: RoomModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = room !== null;

  useLockBodyScroll(open);

  // Sincroniza el estado de React con el <dialog> nativo
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      // Si el clic cae en el propio <dialog> (el fondo), se cierra
      onClick={(e) => e.target === e.currentTarget && onClose()}
      aria-label={room?.name}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto bg-cream text-cocoa backdrop:bg-cocoa/60 backdrop:backdrop-blur-[2px]"
    >
      {room && (
        <div className="relative grid md:grid-cols-[3fr_2fr]">
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="absolute right-3 top-3 z-10 cursor-pointer rounded-full bg-cream/90 p-2 transition-colors hover:bg-sand"
          >
            <X className="size-5" />
          </button>

          {/* key: al cambiar de habitación, la galería vuelve a la foto 1 */}
          <RoomGallery key={room.slug} images={room.images} name={room.name} />

          <div className="flex flex-col gap-5 p-6 md:p-8">
            <Eyebrow className="text-taupe">{room.tag}</Eyebrow>
            <Heading as="h2" size="md">
              {room.name}
            </Heading>

            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm font-light">
              {room.amenities.map((amenity) => (
                <li key={amenity} className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-taupe" aria-hidden />
                  {amenity}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-col gap-5 border-t border-line pt-5">
              <RoomPrice
                standardPrice={room.standardPrice}
                corporatePrice={room.corporatePrice}
              />
              <Button
                href={whatsappLink(
                  `Hola, quisiera consultar disponibilidad para la ${room.name} en Alma Host.`,
                )}
                external
                className="w-full"
              >
                Consultar disponibilidad
              </Button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
