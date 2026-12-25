import Link from "next/link";
import type { IconType } from "react-icons";
import {
  FaFacebookF,
  FaInstagram,
  FaLocationDot,
  FaWhatsapp,
} from "react-icons/fa6";
import Logo from "@/components/common/Logo";
import NavLinks from "@/components/layout/NavLinks";
import { Heading } from "@/components/ui/Typography";
import { getDictionary } from "@/data/dictionary";
import { localizedPath } from "@/lib/i18n";
import { routes } from "@/lib/routes";
import { mapsUrl, site } from "@/lib/site";
import { whatsappLink } from "@/lib/whatsapp";

interface IconLink {
  href: string;
  label: string;
  Icon: IconType;
}

const socials: IconLink[] = [
  { href: site.instagram, label: "Instagram", Icon: FaInstagram },
  { href: site.facebook, label: "Facebook", Icon: FaFacebookF },
];

const linkClass = "inline-block py-1.5 transition-opacity hover:opacity-70";

function IconLinks({ items }: { items: IconLink[] }) {
  return (
    <ul className="mt-3">
      {items.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex gap-2.5 py-1.5 transition-opacity hover:opacity-70"
          >
            <Icon size={16} aria-hidden="true" className="mt-1 shrink-0" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default async function Footer() {
  const { cta, footerCopy, lang, messages, navItems } = await getDictionary();
  const year = new Date().getFullYear();

  const contacts: IconLink[] = [
    {
      href: whatsappLink(messages.general),
      label: site.phoneDisplay,
      Icon: FaWhatsapp,
    },
    { href: mapsUrl, label: site.address, Icon: FaLocationDot },
  ];

  return (
    <footer className="page-gutter bg-sand pt-14 pb-8">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
        <div className="max-md:col-span-2">
          <Link
            href={localizedPath(lang, routes.home)}
            aria-label={cta.backHome}
            className="block w-32"
          >
            <Logo variant="cocoa" alt="" sizes="128px" className="w-full" />
          </Link>
          <p className="mt-5 max-w-[22ch] text-balance">{footerCopy.tagline}</p>
        </div>

        <div className="max-md:order-last max-md:col-span-2">
          <Heading as="h3" size="sm">
            {footerCopy.contact}
          </Heading>
          <address className="not-italic">
            <IconLinks items={contacts} />
          </address>
        </div>

        <div>
          <Heading as="h3" size="sm">
            {footerCopy.explore}
          </Heading>
          <NavLinks
            items={navItems}
            lang={lang}
            className="mt-3"
            linkClassName={linkClass}
          />
        </div>

        <div>
          <Heading as="h3" size="sm">
            {footerCopy.follow}
          </Heading>
          <IconLinks items={socials} />
        </div>
      </div>

      <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-cocoa/20 pt-6 text-sm">
        <p>
          © {year} {site.name}
        </p>
        <Link
          href={localizedPath(lang, routes.politicas)}
          className={linkClass}
        >
          {footerCopy.policies}
        </Link>
      </div>
    </footer>
  );
}
