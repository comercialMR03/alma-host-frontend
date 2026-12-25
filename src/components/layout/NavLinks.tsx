import type { NavItem } from "@/types/navigation";
import type { Lang } from "@/lib/i18n";
import { sectionHref } from "@/lib/routes";

interface NavLinksProps {
  items: NavItem[];
  lang: Lang;
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
}

export default function NavLinks({
  items,
  lang,
  className,
  linkClassName,
  onNavigate,
}: NavLinksProps) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item.section}>
          <a
            href={sectionHref(lang, item.section)}
            onClick={onNavigate}
            className={linkClassName}
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
