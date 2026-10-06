import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "light" | "outline-light" | "outline";
type Size = "md" | "lg";

const base =
  "inline-flex cursor-pointer items-center justify-center gap-3 rounded-full uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

const variants: Record<Variant, string> = {
  primary: "bg-cocoa text-cream hover:bg-taupe",
  light: "bg-cream text-cocoa font-medium hover:bg-sand",
  "outline-light":
    "border border-cream/70 font-medium text-cream hover:bg-cream hover:text-cocoa",
  outline:
    "border border-cocoa/60 font-medium text-cocoa hover:bg-cocoa hover:text-cream",
};

const sizes: Record<Size, string> = {
  md: "px-7 py-3 text-xs tracking-[0.2em]",
  lg: "px-10 py-4 text-xs tracking-[0.25em]",
};

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  external = false,
  onClick,
  type = "button",
  className,
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
