import type { ReactNode } from "react";
import type { HighlightIconName } from "@/types/highlight";

// Dibujos propios de la marca: trazo en el color del texto y rellenos sólidos
const drawings: Record<HighlightIconName, ReactNode> = {
  cafe: (
    <>
      <path d="M31 53 35 29h27l5 24Z" />
      <path d="M35 29q13-14 27 0" />
      <circle cx="48.5" cy="18" r="3" fill="currentColor" />
      <path d="m35 31-11 4 8 9" />
      <path d="M64 33q16-3 16 6l-3 18" strokeWidth="4" />
      <path d="M32 57h33l6 32H26Z" fill="currentColor" />
      <path d="M84 71h24l-1 11q-1 8-9 8h-4q-8 0-9-8Z" />
      <path d="M108 74q8 0 7 6t-9 6" />
      <path d="M92 63q-4-5 0-10t0-10M101 63q-4-5 0-10t0-10" />
    </>
  ),
  piscina: (
    <>
      <path d="M28 82V35q0-10 9-10t9 9M56 82V35q0-10 9-10t9 9" />
      <path d="M28 50h28M28 63h28" />
      <path
        d="M12 78q8-7 16 0t16 0 16 0 16 0 16 0 16 0v20q-48 3-96 0Z"
        fill="currentColor"
      />
      <circle cx="102" cy="36" r="8" />
      <path d="M102 21v-5M102 56v-5M87 36h-1M118 36h-1M91 25l-3-3M113 25l3-3M91 47l-3 3M113 47l3 3" />
    </>
  ),
  laptop: (
    <>
      <path d="M23 40q0-5 5-5l46-1q5 0 5 5v35H23Z" fill="currentColor" />
      <path d="M12 79h78l4 8q0 3-4 3H12q-4 0-4-3Z" />
      <path d="M96 70h19l-3 20h-13Z" />
      <path d="M105 69C93 64 88 54 89 42c10 5 16 14 16 27Z" />
      <path d="M106 69c-1-14 4-22 12-27 3 12-1 22-12 27Z" fill="currentColor" />
      <path d="M105 60c-6-12-5-24 1-34 6 10 6 23 0 34" />
    </>
  ),
  ubicacion: (
    <>
      <path d="M10 92q52-5 104 0" />
      <path d="M36 90q5-22 0-42M42 90q5-22-1-42" />
      <path d="M38 47C30 37 20 36 11 43c9 6 19 8 27 4Z" fill="currentColor" />
      <path d="M39 47c10-9 20-9 28-1-9 6-19 6-28 1Z" fill="currentColor" />
      <path d="M38 46C29 38 26 28 30 18c9 7 12 17 8 28Z" />
      <path d="M39 46c-1-12 5-21 15-24 2 11-3 20-15 24Z" />
      <path d="M38 48c-10 1-16 7-17 16 10 0 16-6 17-16Z" />
      <path
        d="M89 84C78 68 72 59 72 49a17 17 0 0 1 34 0c0 10-6 19-17 35Zm0-28a7 7 0 1 0 0-14 7 7 0 0 0 0 14Z"
        fill="currentColor"
        fillRule="evenodd"
      />
    </>
  ),
};

export default function HighlightIcon({
  name,
  className,
}: {
  name: HighlightIconName;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 8 124 92"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {drawings[name]}
    </svg>
  );
}
