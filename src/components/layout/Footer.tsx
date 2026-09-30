import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa6";
import LogoMark from "@/components/common/LogoMark";
import { site, whatsappLink } from "@/lib/site";

const links = [
  { href: "#habitaciones", label: "Habitaciones" },
  { href: "#areas", label: "Áreas comunes" },
  { href: "#servicios", label: "Servicios" },
  { href: "#corporativo", label: "Tarifas corporativas" },
  { href: "#ubicacion", label: "Cómo llegar" },
];

const socials = [
  { href: site.instagram, label: "Instagram", Icon: FaInstagram },
  { href: site.facebook, label: "Facebook", Icon: FaFacebookF },
  { href: whatsappLink(), label: "WhatsApp", Icon: FaWhatsapp },
];

const headingClass = "text-[0.65rem] uppercase tracking-[0.35em] text-line";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-cocoa text-cream">
      {/* Bloque de marca + llamada a la acción */}
      <div className="mx-auto flex max-w-6xl flex-col items-center px-6 pt-20 pb-16 text-center">
        <a href="#inicio" aria-label="Volver al inicio" className="flex flex-col items-center">
          <LogoMark className="h-20 w-auto md:h-24" />
          <span className="mt-3 pl-[0.6em] text-[0.65rem] uppercase tracking-[0.6em]">
            Host
          </span>
        </a>

        <p className="mt-8 font-display text-2xl leading-snug md:text-3xl">
          {site.tagline}
        </p>

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-3 rounded-full border border-cream/40 px-8 py-3.5 text-xs uppercase tracking-[0.25em] transition-colors duration-300 hover:bg-cream hover:text-cocoa"
        >
          <FaWhatsapp className="text-base" aria-hidden />
          Reserva tu estadía
        </a>
      </div>

      {/* Información */}
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 border-t border-cream/10 py-14 text-center md:grid-cols-3 md:text-left">
          <div>
            <h3 className={headingClass}>Explora</h3>
            <ul className="mt-6 space-y-3 text-sm">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-cream/80 transition-colors hover:text-cream"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={headingClass}>Contacto</h3>
            <address className="mt-6 space-y-3 text-sm not-italic text-cream/80">
              <p>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-cream"
                >
                  {site.phoneDisplay}
                </a>
              </p>
              <p>{site.address}</p>
              <p className="text-xs italic text-cream/50">{site.addressNote}</p>
            </address>
          </div>

          <div>
            <h3 className={headingClass}>Tu estadía</h3>
            <dl className="mt-6 space-y-3 text-sm text-cream/80">
              <div>
                <dt className="inline">Check-in </dt>
                <dd className="inline">desde las {site.checkIn}</dd>
              </div>
              <div>
                <dt className="inline">Check-out </dt>
                <dd className="inline">hasta las {site.checkOut}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Barra inferior */}
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-6 px-6 py-8 md:flex-row md:justify-between">
          <p className="text-xs tracking-wide text-cream/50">
            © {year} {site.name} · Pucallpa, Perú
          </p>

          <ul className="flex items-center gap-7">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} de ${site.name}`}
                  className="block text-cream/60 transition-colors duration-300 hover:text-cream"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
