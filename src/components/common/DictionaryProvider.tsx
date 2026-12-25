"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { ClientDictionary } from "@/types/dictionary";

const DictionaryContext = createContext<ClientDictionary | null>(null);

interface DictionaryProviderProps {
  dictionary: ClientDictionary;
  children: ReactNode;
}

/** Lleva los textos del idioma actual a los componentes de cliente. */
export function DictionaryProvider({
  dictionary,
  children,
}: DictionaryProviderProps) {
  return <DictionaryContext value={dictionary}>{children}</DictionaryContext>;
}

export function useDictionary() {
  const dictionary = useContext(DictionaryContext);
  if (!dictionary) {
    throw new Error("useDictionary debe usarse dentro de DictionaryProvider");
  }
  return dictionary;
}
