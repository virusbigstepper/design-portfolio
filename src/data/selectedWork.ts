/**
 * Selected Work index entries.
 *
 * Deliberately separate from `src/data/projects.ts`, which drives the homepage
 * section. The index has its own numbering, disciplines and copy, so keeping
 * them apart means editing one never disturbs the other.
 *
 * Everything here is intended to be edited freely — order, copy, routes and
 * which preview each entry uses.
 *
 * `preview` selects a renderer in SelectedWorkIndex:
 *   "placeholder-landscape" | "placeholder-square"  — awaiting real assets
 *   "carousels"                                     — existing carousel covers
 *   "archive"                                       — existing archive artwork
 */

export type PreviewKind =
  | "placeholder-landscape"
  | "placeholder-square"
  | "carousels"
  | "archive";

export interface SelectedWorkEntry {
  number: string;
  /** Lowercase, newline-separated for the two-line editorial setting. */
  title: string;
  discipline: string;
  year: string;
  description: string;
  route: string;
  preview: PreviewKind;
  /** Alt text / label for the preview region. */
  previewLabel: string;
}

export const selectedWork: SelectedWorkEntry[] = [
  {
    number: "01",
    title: "gravity\nproduct",
    discipline: "Product Design",
    year: "2026",
    description:
      "Designing and improving the experience of building and managing AI agents.",
    route: "/work/gravity-product",
    preview: "placeholder-landscape",
    previewLabel: "gravity product — awaiting assets",
  },
  {
    number: "02",
    title: "gravity\nidentity",
    discipline: "Brand Identity",
    year: "2026",
    description: "Identity exploration and visual direction for Gravity.",
    route: "/work/gravity-identity",
    preview: "placeholder-square",
    previewLabel: "gravity identity — awaiting assets",
  },
  {
    number: "03",
    title: "gravity\ncarousels",
    discipline: "Graphic Design",
    year: "2026",
    description:
      "Editorial social media systems and visual storytelling for Gravity.",
    route: "/work/gravity-carousels",
    preview: "carousels",
    previewLabel: "Gravity carousel covers",
  },
  {
    number: "04",
    title: "visual\narchive",
    discipline: "Experimental Graphics",
    year: "ongoing",
    description: "Posters, layouts, covers and visual experiments.",
    route: "/archive",
    preview: "archive",
    previewLabel: "Visual archive artwork",
  },
];

export const PROJECT_COUNT = selectedWork.length;
