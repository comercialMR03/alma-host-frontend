"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDictionary } from "@/components/common/DictionaryProvider";
import { fill } from "@/lib/i18n";

interface RoomGalleryProps {
  images: StaticImageData[];
  name: string;
}

const arrow =
  "absolute top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-cream/90 p-2 transition-colors hover:bg-cream";

export default function RoomGallery({ images, name }: RoomGalleryProps) {
  const { a11y, roomCopy } = useDictionary();
  const [index, setIndex] = useState(0);
  const total = images.length;
  const current = images[index];

  // Avanza o retrocede en bucle (de la última vuelve a la primera)
  const go = (step: number) => setIndex((i) => (i + step + total) % total);

  if (!current) return null;

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-4/3 overflow-hidden bg-sand">
        <Image
          src={current}
          alt={fill(roomCopy.photoAlt, { name, n: index + 1, total })}
          fill
          placeholder="blur"
          sizes="(min-width: 768px) 60vw, 100vw"
          className="object-cover"
        />

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={a11y.previousPhoto}
              className={cn(arrow, "left-3")}
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={a11y.nextPhoto}
              className={cn(arrow, "right-3")}
            >
              <ChevronRight className="size-5" />
            </button>
            <p className="absolute bottom-3 right-3 rounded-full bg-cocoa/70 px-3 py-1 text-xs text-cream">
              {index + 1} / {total}
            </p>
          </>
        )}
      </div>

      {total > 1 && (
        <ul className="flex gap-2 px-3 pb-1 md:px-0">
          {images.map((image, i) => (
            <li key={i} className="flex-1">
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={fill(roomCopy.viewPhoto, { n: i + 1 })}
                aria-current={i === index}
                className={cn(
                  "relative block aspect-4/3 w-full cursor-pointer overflow-hidden transition-opacity",
                  i === index
                    ? "opacity-100 ring-2 ring-cocoa"
                    : "opacity-60 hover:opacity-100",
                )}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
