import Link from "next/link";
import { FaFacebookF, FaInstagram } from "react-icons/fa6";
import Logo from "@/components/common/Logo";
import NavLinks from "@/components/layout/NavLinks";
import Button from "@/components/ui/Button";
import { Heading } from "@/components/ui/Typography";
import { cta, footerCopy } from "@/data/copy";
import { navItems } from "@/data/navigation";
import { routes } from "@/lib/routes";
import { mapsUrl, site } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";

const socials = [
  { href: site.instagram, label: "Instagram", Icon: FaInstagram },
  { href: site.facebook, label: "Facebook", Icon: FaFacebookF },
];

const linkClass = "inline-block py-1.5 transition-opacity hover:opacity-70";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="page-gutter bg-cocoa pt-14 pb-8 text-cream md:pt-24">
      {/* Última invitación a reservar */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Heading size="xl">{footerCopy.invitation}</Heading>
        <Button
          href={whatsappLink()}
          external
          variant="accent"
          size="compact"
          className="min-h-12 hover:bg-cream hover:text-cocoa md:shrink-0"
        >
          {cta.reserveWhatsApp}
        </Button>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-cream/25 pt-10 text-lg md:mt-16 md:grid-cols-4 md:pt-14">
        <div className="max-md:col-span-2">
          <Link
            href={routes.home}
            aria-label={cta.backHome}
            className="block w-32"
          >
            <Logo variant="cream" alt="" sizes="128px" className="w-full" />
          </Link>
          <p className="mt-5 max-w-[22ch] text-balance">{site.tagline}</p>
        </div>

        <div className="max-md:order-last max-md:col-span-2">
          <Heading as="h3" size="sm">
            {footerCopy.contact}
          </Heading>
          <address className="mt-3 not-italic">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {site.phoneDisplay}
            </a>
            <br />
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {site.address}
            </a>
          </address>
        </div>

        <div>
          <Heading as="h3" size="sm">
            {footerCopy.explore}
          </Heading>
          <NavLinks
            items={navItems}
            className="mt-3"
            linkClassName={linkClass}
          />
        </div>

        <div>
          <Heading as="h3" size="sm">
            {footerCopy.follow}
          </Heading>
          <ul className="mt-3">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 py-1.5 transition-opacity hover:opacity-70"
                >
                  <Icon size={16} aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-cream/25 pt-6 text-cream/85">
        <p>
          © {year} {site.name}
        </p>
        <Link href={routes.politicas} className={linkClass}>
          {footerCopy.policies}
        </Link>
      </div>
    </footer>
  );
}
