"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface GrowingLineProps {
  /** Punto desde el que crece la línea. */
  from: "left" | "center" | "right";
  className?: string;
}

const origins = {
  left: "origin-left",
  center: "origin-center",
  right: "origin-right",
};

/** Línea decorativa que se dibuja al entrar en pantalla. */
export default function GrowingLine({ from, className }: GrowingLineProps) {
  return (
    // El contenedor mide siempre lo mismo: así se detecta bien cuándo se ve
    <motion.span
      aria-hidden="true"
      className={cn("h-0.5 flex-1", className)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
    >
      <motion.span
        className={cn("block h-full bg-current", origins[from])}
        variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1 } }}
        transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.span>
  );
}
