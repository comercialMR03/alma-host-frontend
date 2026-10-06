export interface PolicyGroup {
  title: string;
  items: string[];
}

export interface Policy {
  slug: string;
  title: string;
  intro?: string;
  groups: PolicyGroup[];
}
