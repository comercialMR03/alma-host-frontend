import type { ReactNode } from "react";
import { Eyebrow, Heading, Text } from "@/components/ui/Typography";
import { cn } from "@/lib/utils";
import GrowingLine from "@/components/ui/GrowingLine";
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
      {align === "center" ? (
        <div className="flex w-full items-center justify-center gap-10">
          <GrowingLine from="right" className="opacity-40 max-md:hidden" />
          <Heading>{title}</Heading>
          <GrowingLine from="left" className="opacity-40 max-md:hidden" />
        </div>
      ) : (
        <Heading>{title}</Heading>
      )}
      {description && <Text className="max-w-xl">{description}</Text>}
    </Reveal>
  );
}
