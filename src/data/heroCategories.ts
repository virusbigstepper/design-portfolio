/**
 * The four work categories, and where each one leads.
 *
 * Single source of truth for BOTH hero navigation methods:
 * - the right-side 01-04 list (the straightforward route)
 * - the selected-work folder (the exploratory route)
 *
 * They must always agree, so neither hardcodes its own targets.
 *
 * `soon` marks a category whose destination exists as a route but has no case
 * study content yet. The route architecture is preserved; the UI just shows a
 * quiet marker rather than inventing project content.
 */

export interface HeroCategory {
  number: string;
  label: string;
  route: string;
  soon?: boolean;
}

export const heroCategories: HeroCategory[] = [
  {
    number: "01",
    label: "Product Design",
    route: "/work/gravity-product",
  },
  {
    number: "02",
    label: "Branding",
    route: "/work/gravity-identity",
    soon: true,
  },
  {
    number: "03",
    label: "Graphic Design",
    route: "/archive",
  },
  {
    number: "04",
    label: "Experiments",
    // The archive's own experiments filter, rather than a duplicate page.
    route: "/archive?category=experiments",
  },
];
