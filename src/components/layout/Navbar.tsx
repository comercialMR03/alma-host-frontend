"use client";

import { useEffect, useState } from "react";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useScrolled } from "@/hooks/useScrolled";
import { whatsappLink } from "@/lib/site";
import { navItems } from "@/data/navigation";
import Logo from "@/components/common/Logo";
import NavLinks from "@/components/layout/NavLinks";
import Button from "@/components/ui/Button";
import { routes } from "@/lib/routes";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();

  const isHome = usePathname() === "/";

  const solid = scrolled || open || !isHome;

  useLockBodyScroll(open);

  // Cerrar con la tecla Escape
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      {/* Fondo oscuro detrás del menú en celular */}
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 z-45 bg-cocoa/60 backdrop-blur-[2px] transition-opacity duration-300 md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
          solid
            ? "border-line/60 bg-cream/90 text-cocoa backdrop-blur"
            : "border-cream/15 bg-transparent text-cream"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link
            href={routes.home}
            onClick={() => setOpen(false)}
            className="relative block w-28"
          >
            <Logo
              priority
              variant="cream"
              sizes="112px"
              className={cn(
                "w-full transition-opacity duration-500",
                solid && "opacity-0",
              )}
            />
            <Logo
              variant="cocoa"
              alt=""
              sizes="112px"
              className={cn(
                "absolute inset-0 w-full transition-opacity duration-500",
                !solid && "opacity-0",
              )}
            />
          </Link>

          {/* Escritorio */}
          <NavLinks
            items={navItems}
            className="hidden items-center gap-10 md:flex"
            linkClassName="text-xs uppercase tracking-[0.2em] transition-opacity hover:opacity-70"
          />

          <Button
            href={whatsappLink()}
            external
            variant={solid ? "primary" : "outline-light"}
            className="hidden duration-500 md:inline-flex"
          >
            Reservar
          </Button>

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
              <Button
                href={whatsappLink()}
                external
                size="lg"
                onClick={() => setOpen(false)}
                className="w-full tracking-widest"
              >
                Reservar por WhatsApp
              </Button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
