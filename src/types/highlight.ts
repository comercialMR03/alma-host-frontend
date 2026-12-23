export type HighlightIconName = "cafe" | "piscina" | "laptop" | "ubicacion";

export interface Highlight {
  icon: HighlightIconName;
  name: string;
  description: string;
}
