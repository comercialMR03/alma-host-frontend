"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { useDictionary } from "@/components/common/DictionaryProvider";
import { fill } from "@/lib/i18n";

interface AmenityListProps {
  amenities: string[];
  visible?: number;
}

export default function AmenityList({
  amenities,
  visible = 8,
}: AmenityListProps) {
  const { roomCopy } = useDictionary();
  const [expanded, setExpanded] = useState(false);
  const hasMore = amenities.length > visible;
  const shown = expanded ? amenities : amenities.slice(0, visible);

  return (
    <div className="flex flex-col gap-3">
      <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-base">
        {shown.map((amenity) => (
          <li key={amenity} className="flex items-start gap-2">
            <Check className="mt-0.5 size-4 shrink-0 text-taupe" aria-hidden />
            {amenity}
          </li>
        ))}
      </ul>

      {hasMore && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="cursor-pointer self-start text-xs uppercase tracking-[0.2em] underline underline-offset-4 hover:text-taupe"
        >
          {expanded
            ? roomCopy.showLess
            : fill(roomCopy.showAll, { n: amenities.length })}
        </button>
      )}
    </div>
  );
}
