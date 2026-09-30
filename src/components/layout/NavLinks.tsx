import type { NavItem } from "@/types/navigation";

interface NavLinksProps {
  items: NavItem[];
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
}

export default function NavLinks({
  items,
  className,
  linkClassName,
  onNavigate,
}: NavLinksProps) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item.href}>
          <a href={item.href} onClick={onNavigate} className={linkClassName}>
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
