import type { ReactNode } from "react";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";
import Reveal from "@/components/ui/Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  /** "center" pone una línea a cada lado del título, para abrir una sección. */
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-5",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading
        className={cn(
          align === "center" &&
            "flex w-full items-center justify-center gap-10 md:before:h-px md:before:flex-1 md:before:bg-current/40 md:after:h-px md:after:flex-1 md:after:bg-current/40",
        )}
      >
        {title}
      </Heading>
      {description && <Text className="max-w-xl">{description}</Text>}
    </Reveal>
  );
}
