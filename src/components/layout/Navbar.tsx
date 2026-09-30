"use client";

import { useState } from "react";
import { useScrolled } from "@/hooks/useScrolled";
import { whatsappLink } from "@/lib/site";
import { navItems } from "@/data/navigation";
import NavLinks from "@/components/layout/NavLinks";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
        solid
          ? "border-line/60 bg-cream/90 text-cocoa backdrop-blur"
          : "border-cream/15 bg-transparent text-cream"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <a
          href="#inicio"
          onClick={() => setOpen(false)}
          className="flex flex-col items-center leading-none"
        >
          <span className="pl-[0.25em] font-display text-2xl uppercase tracking-[0.25em]">
            Alma
          </span>
          <span className="mt-1 pl-[0.6em] text-[0.55rem] uppercase tracking-[0.6em]">
            Host
          </span>
        </a>

        {/* Escritorio */}
        <NavLinks
          items={navItems}
          className="hidden items-center gap-10 md:flex"
          linkClassName="text-xs uppercase tracking-[0.2em] transition-opacity hover:opacity-70"
        />

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className={`hidden rounded-full px-7 py-3 text-xs uppercase tracking-[0.2em] transition-colors duration-500 md:inline-block ${
            solid
              ? "bg-cocoa text-cream hover:bg-taupe"
              : "border border-cream/70 hover:bg-cream hover:text-cocoa"
          }`}
        >
          Reservar
        </a>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          className="flex h-11 w-11 items-center justify-center md:hidden"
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

      {open && (
        <div className="border-t border-line/60 bg-cream text-cocoa md:hidden">
          {/* Celular, dentro del desplegable */}
          <NavLinks
            items={navItems}
            className="flex flex-col px-6 py-4"
            linkClassName="block py-3 text-sm uppercase tracking-widest"
            onNavigate={() => setOpen(false)}
          />
          <div className="px-6 pb-6">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-full bg-cocoa py-4 text-center text-xs uppercase tracking-widest text-cream"
            >
              Reservar por WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
