"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/site";

const links = [
  { href: "#habitaciones", label: "Habitaciones" },
  { href: "#areas", label: "Áreas" },
  { href: "#servicios", label: "Servicios" },
  { href: "#corporativo", label: "Corporativo" },
  { href: "#ubicacion", label: "Ubicación" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-cream/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo en texto (luego lo cambiamos por el SVG) */}
        <a
          href="#inicio"
          onClick={() => setOpen(false)}
          className="flex flex-col items-center leading-none"
        >
          <span className="font-display text-2xl uppercase tracking-[0.25em]">
            Alma
          </span>
          <span className="mt-1 text-[0.6rem] uppercase tracking-[0.6em] text-taupe">
            Host
          </span>
        </a>

        {/* Enlaces: solo en pantallas medianas y grandes */}
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-xs uppercase tracking-widest transition hover:text-taupe"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Botón de reserva: solo en pantallas medianas y grandes */}
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-cocoa px-6 py-2.5 text-xs uppercase tracking-widest text-cream transition hover:bg-taupe md:inline-block"
        >
          Reservar
        </a>

        {/* Botón hamburguesa: solo en celular */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          className="md:hidden"
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Menú desplegable en celular */}
      {open && (
        <div className="border-t border-line/60 bg-cream md:hidden">
          <ul className="flex flex-col px-6 py-4">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm uppercase tracking-widest"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="px-6 pb-5">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-full bg-cocoa py-3 text-center text-xs uppercase tracking-widest text-cream"
            >
              Reservar por WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
