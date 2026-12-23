import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* ---------- Heading ---------- */

type HeadingTag = "h1" | "h2" | "h3" | "p" | "span";
type HeadingSize = "xl" | "lg" | "md" | "sm";

/** xl: cierre del pie · lg: secciones · md: subtítulos · sm: listas y preguntas */
const headingSizes: Record<HeadingSize, string> = {
  xl: "text-[1.75rem] font-normal uppercase tracking-[0.03em] md:text-[3.25rem]",
  lg: "text-[1.75rem] font-normal uppercase tracking-[0.03em] md:text-[2.5rem]",
  md: "text-2xl font-normal md:text-[1.75rem]",
  sm: "text-xl font-normal",
};

interface HeadingProps {
  children: ReactNode;
  as?: HeadingTag;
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
        "font-display leading-tight",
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
  md: "font-light leading-normal text-pretty md:text-[1.1rem] md:leading-normal",
  sm: "text-xs leading-6 md:text-sm",
};

interface TextProps {
  children: ReactNode;
  size?: TextSize;
  className?: string;
}

export function Text({ children, size = "md", className }: TextProps) {
  return <p className={cn(textSizes[size], className)}>{children}</p>;
}
