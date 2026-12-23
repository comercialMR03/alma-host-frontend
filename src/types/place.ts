export interface Place {
  slug: string;
  name: string;
  description: string;
  /** Distancia desde el hospedaje o cómo llegar. */
  reach: string;
  mapsQuery: string;
}
