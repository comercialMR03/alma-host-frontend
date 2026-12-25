export interface PolicyGroup {
  title: string;
  items: string[];
}

export interface Policy {
  slug: string;
  title: string;
  /** Para el índice de la página. */
  shortTitle: string;
  intro?: string;
  groups: PolicyGroup[];
}
