"use client";

import { useCallback, useState } from "react";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { useScrolled } from "@/hooks/useScrolled";
import { whatsappLink } from "@/lib/whatsapp";
import { useDictionary } from "@/components/common/DictionaryProvider";
import Logo from "@/components/common/Logo";
import LanguageSwitch from "@/components/layout/LanguageSwitch";
import NavLinks from "@/components/layout/NavLinks";
import Button from "@/components/ui/Button";
import { localizedPath } from "@/lib/i18n";
import { routes } from "@/lib/routes";

export default function Navbar() {
  const { a11y, cta, lang, messages, navItems } = useDictionary();
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();

  const isHome = useSelectedLayoutSegment() === null;

  const solid = scrolled || open || !isHome;

  useLockBodyScroll(open);

  const close = useCallback(() => setOpen(false), []);
  useEscapeKey(open, close);

  return (
    <>
      {/* Fondo oscuro detrás del menú en celular */}
      <div
        aria-hidden="true"
        onClick={close}
        className={cn(
          "fixed inset-0 z-45 bg-cocoa/60 backdrop-blur-[2px] transition-opacity duration-300 md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${
          solid
            ? "border-line/60 bg-white/90 text-cocoa backdrop-blur"
            : "border-cream/15 bg-transparent text-cream"
        }`}
      >
        <nav className="flex items-center justify-between page-gutter py-5">
          <Link
            href={localizedPath(lang, routes.home)}
            onClick={close}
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
            lang={lang}
            className="hidden items-center gap-10 md:flex"
            linkClassName="transition-opacity hover:opacity-70"
          />

          <div className="flex items-center gap-2 md:gap-5">
            <LanguageSwitch />

            <Button
              href={whatsappLink(messages.general)}
              external
              variant="accent"
              size="compact"
              className="hidden md:inline-flex"
            >
              {cta.reserve}
            </Button>

            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? a11y.closeMenu : a11y.openMenu}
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
          </div>
        </nav>

        {open && (
          <div className="border-t border-line/60 bg-white text-cocoa md:hidden">
            {/* Celular, dentro del desplegable */}
            <NavLinks
              items={navItems}
              lang={lang}
              className="page-gutter flex flex-col py-3"
              linkClassName="block py-3 font-display text-2xl"
              onNavigate={close}
            />
            <div className="page-gutter pb-6">
              <Button
                href={whatsappLink(messages.general)}
                external
                variant="accent"
                size="compact"
                onClick={close}
                className="min-h-12 w-full"
              >
                {cta.reserveWhatsApp}
              </Button>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
