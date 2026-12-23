import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "light" | "outline-light" | "outline" | "accent";
type Size = "md" | "lg" | "compact" | "bar";

const base =
  "inline-flex cursor-pointer items-center justify-center gap-3 rounded-full uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current";

const variants: Record<Variant, string> = {
  primary: "bg-cocoa text-cream hover:bg-taupe",
  light: "bg-cream text-cocoa font-medium hover:bg-sand",
  "outline-light":
    "border border-cream/70 font-medium text-cream hover:bg-cream hover:text-cocoa",
  outline:
    "border border-cocoa/60 font-medium text-cocoa hover:bg-cocoa hover:text-cream",
  accent: "bg-brick font-semibold text-white hover:bg-cocoa",
};

const sizes: Record<Size, string> = {
  md: "px-7 py-3 text-xs tracking-[0.2em]",
  lg: "px-10 py-4 text-xs tracking-[0.25em]",
  compact: "rounded-md px-6 py-2.5 text-base normal-case",
  bar: "min-h-14 rounded-none px-6 text-base normal-case",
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

  if (href && external) {
    return (
      <a
        href={href}
        onClick={onClick}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
