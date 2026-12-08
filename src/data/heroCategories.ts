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
  /** Hidden until real content exists. Kept in the list so it is one flag to bring back. */
  hidden?: boolean;
}

const allHeroCategories: HeroCategory[] = [
  {
    number: "01",
    label: "Product Design",
    route: "/work/gravity-product",
    hidden: true,
  },
  {
    number: "02",
    label: "Branding",
    route: "/work/gravity-identity",
    soon: true,
    hidden: true,
  },
  {
    number: "03",
    label: "brand book",
    route: "/work/gravity-identity",
  },
  {
    number: "04",
    label: "visual archive",
    route: "/archive",
  },
  {
    number: "05",
    label: "carousels",
    route: "/work/gravity-carousels",
  },
];

/** Visible categories, renumbered so the list never starts at 03. */
export const heroCategories: HeroCategory[] = allHeroCategories
  .filter((c) => !c.hidden)
  .map((c, i) => ({ ...c, number: String(i + 1).padStart(2, "0") }));
