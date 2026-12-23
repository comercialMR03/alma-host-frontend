export type HighlightIconName = "cafe" | "piscina" | "laptop" | "maleta";

export interface Highlight {
  icon: HighlightIconName;
  name: string;
  description: string;
}
