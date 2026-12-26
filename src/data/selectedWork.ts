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
 *   "brandbook"                                     — the identity book's cover and first pages
 */

export type PreviewKind =
  | "placeholder-landscape"
  | "placeholder-square"
  | "carousels"
  | "archive"
  | "brandbook";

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

export interface SelectedWorkEntryInternal extends SelectedWorkEntry {
  /** Hidden until real assets exist. */
  hidden?: boolean;
}

const allSelectedWork: SelectedWorkEntryInternal[] = [
  {
    number: "01",
    title: "gravity\nproduct",
    discipline: "Product Design",
    year: "2026",
    description:
      "Designing and improving the experience of building and managing AI agents.",
    route: "/work/gravity-product",
    hidden: true,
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
    preview: "brandbook",
    previewLabel: "gravity brand book",
  },
  {
    number: "03",
    title: "visual\narchive",
    discipline: "Experimental Graphics",
    year: "ongoing",
    description: "Posters, layouts, covers and visual experiments.",
    route: "/archive",
    preview: "archive",
    previewLabel: "Visual archive artwork",
  },
  {
    number: "04",
    title: "carousels",
    discipline: "Graphic Design",
    year: "2026",
    description:
      "Editorial social media systems and visual storytelling for Gravity.",
    route: "/work/gravity-carousels",
    preview: "carousels",
    previewLabel: "carousel covers",
  },
];

export const selectedWork: SelectedWorkEntry[] = allSelectedWork
  .filter((e) => !e.hidden)
  .map(({ hidden: _hidden, ...e }, i) => ({
    ...e,
    number: String(i + 1).padStart(2, "0"),
  }));

export const PROJECT_COUNT = selectedWork.length;
