import type { ReactNode } from "react";

interface DisclosureProps {
  title: string;
  children: ReactNode;
}

/** Título que se abre y se cierra para mostrar su contenido. */
export default function Disclosure({ title, children }: DisclosureProps) {
  return (
    <details className="group border-b border-cocoa/20">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-xl [&::-webkit-details-marker]:hidden">
        {title}
        <span
          aria-hidden="true"
          className="text-2xl leading-none transition-transform duration-300 group-open:rotate-45"
        >
          +
        </span>
      </summary>
      <div className="pb-6">{children}</div>
    </details>
  );
}
