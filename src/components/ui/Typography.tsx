import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ---------- Heading ---------- */

type HeadingLevel = "h1" | "h2" | "h3";
type HeadingSize = "xl" | "lg" | "md";

const headingSizes: Record<HeadingSize, string> = {
  xl: "text-4xl md:text-6xl",
  lg: "text-3xl md:text-5xl",
  md: "text-2xl md:text-3xl",
};

interface HeadingProps {
  children: ReactNode;
  as?: HeadingLevel;
  size?: HeadingSize;
  className?: string;
}

export function Heading({
  children,
  as: Tag = "h2",
  size = "lg",
  className,
}: HeadingProps) {
  return (
    <Tag
      className={cn(
        "font-display font-normal leading-tight",
        headingSizes[size],
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/* ---------- Eyebrow ---------- */

interface EyebrowProps {
  children: ReactNode;
  className?: string;
}

export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p className={cn("text-xs uppercase tracking-[0.4em]", className)}>
      {children}
    </p>
  );
}

/* ---------- Text ---------- */

type TextSize = "md" | "sm";

const textSizes: Record<TextSize, string> = {
  md: "text-sm leading-7 md:text-base md:leading-8",
  sm: "text-xs leading-6 md:text-sm",
};

interface TextProps {
  children: ReactNode;
  size?: TextSize;
  className?: string;
}

export function Text({ children, size = "md", className }: TextProps) {
  return (
    <p className={cn("font-light", textSizes[size], className)}>{children}</p>
  );
}
