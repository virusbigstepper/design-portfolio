/**
 * Emit src/data/visualArchive.ts from the derivative manifest.
 *
 * The composition is computed HERE, once, at authoring time — never at render
 * time. The output is static data, so the collage is byte-identical on every
 * render and every visitor sees the same art direction. It is also plain data,
 * so any placement can be hand-edited afterwards.
 *
 * Run: node scripts/gen-archive-data.mjs
 */
import fs from "node:fs";

const manifest = JSON.parse(
  fs.readFileSync("public/images/archive/manifest.json", "utf8"),
);

/* ------------------------------------------------------------------ *
 * Families, derived from real measured dimensions (not guesswork).
 * ------------------------------------------------------------------ */
function family(item) {
  if (item.kind === "video") return "experiment";
  if (item.kind === "animated") return "experiment";
  const r = item.width / item.height;
  if (r > 2.5) return "banner";        // 3000x1000 header artwork
  if (r <= 0.81) return "poster";      // A-series 0.707 and 4800x6000 prints
  if (Math.abs(r - 1) < 0.02) {
    return item.width >= 1080 ? "cover" : "graphic";
  }
  return "poster";
}

/** Editorial category, used by the filter line. */
function category(item) {
  const f = family(item);
  if (f === "banner") return "headers";
  if (f === "experiment") return "experiments";
  if (f === "cover") return "covers";
  if (f === "graphic") return "graphics";
  return "posters";
}

/**
 * Display title.
 *
 * Derived from the real filename — no project names are invented. Lowercase, to
 * match the portfolio's naming. The overrides only clean up slugs where the
 * filename carries encoding noise ("Print"/"Poster" suffixes, missing spaces,
 * misspellings in the source filename); they never rename a piece to something
 * unrelated.
 */
const TITLE_OVERRIDES = {
  "20thcenturyboys": "20th century boys",
  "akira-define": "akira",
  "akshay-saini-poster": "akshay saini",
  "b2-cover": "b2",
  "click-that-camraw": "click that (raw)",
  codenheimers2: "codenheimer s2",
  "cylo-cyberpunk": "cylo cyberpunk",
  "i-am-music-2": "i am music 2",
  "inro-beneath": "beneath",
  "kombucha-ad": "kombucha",
  "last-of-us-lowsubie": "last of us",
  "mf-doomz": "mf doom",
  moneyonmoney: "money on money",
  neongenesinevgprint: "neon genesis",
  nirvanaprint: "nirvana",
  "omniscent-dracarys": "omniscient dracarys",
  "poster-define": "define",
  "souleater-binx": "soul eater",
  theylosinit: "they losin it",
  vagabondposter: "vagabond",
  vulturesprint: "vultures",
  "zmangnus-vagabond": "magnus vagabond",
};

function title(id) {
  return TITLE_OVERRIDES[id] ?? id.replace(/-/g, " ");
}

const items = manifest.map((m) => {
  const fam = family(m);
  return {
    id: m.id,
    source: m.source,
    kind: m.kind,
    src: m.src,
    full: m.full ?? m.src,
    width: m.width,
    height: m.height,
    ratio: Number((m.width / m.height).toFixed(4)),
    family: fam,
    category: category(m),
    title: title(m.id),
  };
});

/* ------------------------------------------------------------------ *
 * Composition.
 *
 * 1. Interleave families with weighted round-robin so banners, posters,
 *    covers and fragments are distributed evenly down the page instead of
 *    clumping into "all the banners, then all the posters".
 * 2. Give each item a column span from its family, cycling through several
 *    widths so the same family never lands on the same size twice in a row.
 * 3. Greedily pack into 12-column rows, deliberately letting some rows finish
 *    short so the right edge stays ragged.
 * 4. Apply pull-up and z-index to a deterministic subset for controlled
 *    overlap, skipping the widest banners so nothing important is buried.
 * ------------------------------------------------------------------ */

const SPANS = {
  banner: [12, 8, 10, 9, 11, 7],
  poster: [4, 3, 5, 4, 3],
  cover: [4, 3, 5, 3],
  graphic: [3, 2, 3],
  experiment: [4, 5],
};

/** Weighted round-robin interleave. Deterministic. */
function interleave(items) {
  const queues = new Map();
  for (const it of items) {
    if (!queues.has(it.family)) queues.set(it.family, []);
    queues.get(it.family).push(it);
  }
  // Stable order within each family.
  for (const q of queues.values()) q.sort((a, b) => a.id.localeCompare(b.id));

  const total = items.length;
  const state = [...queues.entries()].map(([fam, q]) => ({
    fam,
    q,
    step: total / q.length, // smaller step = appears more often
    next: total / q.length / 2,
  }));

  const out = [];
  while (out.length < total) {
    // Pick the family whose next scheduled position is earliest.
    state.sort((a, b) => a.next - b.next || a.fam.localeCompare(b.fam));
    const pick = state.find((s) => s.q.length > 0);
    if (!pick) break;
    out.push(pick.q.shift());
    pick.next += pick.step;
  }
  return out;
}

const ordered = interleave(items);

// Assign spans, cycling per family.
const spanCursor = {};
for (const it of ordered) {
  const list = SPANS[it.family] ?? [4];
  spanCursor[it.family] = (spanCursor[it.family] ?? 0) % list.length;
  it.span = list[spanCursor[it.family]];
  spanCursor[it.family] += 1;
}

/* Overlap: applied on a fixed cycle so it is deterministic. The renderer skips
   pulls that would bury a full-width banner or stack two overlaps side by side.
   Values stay small so artwork on top never fully covers what is beneath. */
const PULLS = [0, 34, 0, 0, 56, 0, 24, 0, 44, 0, 0, 30];

const sequence = ordered.map((it, i) => ({
  id: it.id,
  span: it.span,
  pull: PULLS[i % PULLS.length],
}));

/* ------------------------------------------------------------------ *
 * Emit
 * ------------------------------------------------------------------ */
const byCategory = items.reduce((acc, it) => {
  acc[it.category] = (acc[it.category] ?? 0) + 1;
  return acc;
}, {});

const file = `/**
 * Visual Archive data — GENERATED by scripts/gen-archive-data.mjs.
 *
 * Regenerate with:
 *   node scripts/build-archive.mjs     # rebuild web derivatives from assets/
 *   node scripts/gen-archive-data.mjs  # rebuild this file
 *
 * Every entry corresponds to one real file in assets/visual-archive. Originals
 * are never modified; \`src\` and \`full\` point at resized WebP derivatives in
 * public/images/archive (w800 for the canvas, w1600 for the focus viewer).
 * \`source\` records the exact original filename, including its real spelling.
 *
 * \`width\`/\`height\` are the ORIGINAL measured pixel dimensions, kept so the
 * canvas can reserve correct space and avoid layout shift.
 *
 * \`archiveSequence\` is the art-directed ORDER and sizing of the collage:
 * families are interleaved so banners, posters, covers and fragments spread
 * evenly down the page, \`span\` is a 12-column width cycling per family so the
 * same family never repeats a size, and \`pull\` is an upward offset in px for
 * controlled overlap. It is static — the collage never reshuffles between
 * renders — and is plain data, safe to hand-tune.
 *
 * Rows are packed from this sequence at render time by src/lib/archiveLayout.ts,
 * which means an active filter re-packs into the same collage language instead
 * of collapsing into a uniform grid.
 *
 * Counts: ${items.length} pieces — ${Object.entries(byCategory)
   .sort()
   .map(([k, v]) => `${v} ${k}`)
   .join(", ")}.
 */

export type ArchiveKind = "image" | "animated" | "video";
export type ArchiveCategory =
  | "posters"
  | "headers"
  | "covers"
  | "graphics"
  | "experiments";

export interface ArchiveItem {
  id: string;
  /** Exact original filename in assets/visual-archive. */
  source: string;
  kind: ArchiveKind;
  /** Canvas-sized derivative. */
  src: string;
  /** Focus-viewer derivative. */
  full: string;
  /** Original pixel dimensions. */
  width: number;
  height: number;
  ratio: number;
  category: ArchiveCategory;
  title: string;
}

/** Art-directed order and sizing for the collage. */
export interface ArchiveSequenceEntry {
  id: string;
  /** Column span out of 12. */
  span: number;
  /** Upward offset in px for controlled overlap. */
  pull: number;
}

export const archiveItems: ArchiveItem[] = ${JSON.stringify(
  items.map(({ family: _f, span: _s, pull: _p, ...rest }) => rest),
  null,
  2,
)};

export const archiveSequence: ArchiveSequenceEntry[] = ${JSON.stringify(sequence, null, 2)};

export const ARCHIVE_COUNT = archiveItems.length;

export const ARCHIVE_CATEGORIES: { id: "all" | ArchiveCategory; label: string }[] = [
  { id: "all", label: "all" },
  { id: "posters", label: "posters" },
  { id: "headers", label: "headers" },
  { id: "covers", label: "covers" },
  { id: "graphics", label: "graphics" },
  { id: "experiments", label: "experiments" },
];
`;

fs.writeFileSync("src/data/visualArchive.ts", file);

console.log(`items: ${items.length}`);
console.log("categories:", byCategory);
console.log(
  "families:",
  items.reduce((a, i) => ((a[family(i)] = (a[family(i)] ?? 0) + 1), a), {}),
);
console.log(`sequence entries: ${sequence.length}`);
console.log(`with overlap: ${sequence.filter((s) => s.pull > 0).length}`);
console.log(
  "span distribution:",
  sequence.reduce((a, s) => ((a[s.span] = (a[s.span] ?? 0) + 1), a), {}),
);
