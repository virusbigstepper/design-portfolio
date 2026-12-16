/**
 * The work list, in the order the work is read on the page, and where each one
 * leads. Labels are the same names the work blocks use, so the list and the
 * blocks cannot drift apart.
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
    label: "identity system",
    route: "/work/gravity-identity",
  },
  {
    number: "04",
    label: "social media carousels",
    route: "/work/gravity-carousels",
  },
  {
    number: "05",
    label: "visual archive",
    route: "/archive",
  },
];

/** Visible categories, renumbered so the list never starts at 03. */
export const heroCategories: HeroCategory[] = allHeroCategories
  .filter((c) => !c.hidden)
  .map((c, i) => ({ ...c, number: String(i + 1).padStart(2, "0") }));
