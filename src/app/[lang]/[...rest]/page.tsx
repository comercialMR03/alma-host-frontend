import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/data/dictionary";

export async function generateMetadata(): Promise<Metadata> {
  const { notFoundCopy } = await getDictionary();
  return { title: notFoundCopy.metaTitle };
}

/** Cualquier dirección que no existe muestra not-found.tsx en su idioma. */
export default function UnknownPage() {
  notFound();
}
