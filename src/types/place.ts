export interface Place {
  slug: string;
  name: string;
  description: string;
  /** Distancia desde Alma Host o cómo llegar. */
  reach: string;
  mapsQuery: string;
}
