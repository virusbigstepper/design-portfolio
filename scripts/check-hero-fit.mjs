/**
 * One-off: estimate total hero height per viewport against the real tier values,
 * to confirm the 01-04 category list stays inside the first viewport.
 *
 * Run: node scripts/check-hero-fit.mjs
 */

const REM = 16;

/** Tiers, shortest last — mirrors globals.css. */
const TIERS = [
  { maxH: Infinity, disp: [4.5, 17, 18], wpy: 1.5, pt: 2, pb: 3.5, gap: 1.5, sgap: 0.5, fh: 10 },
  { maxH: 900, disp: [4, 14.5, 15], wpy: 1.25, pt: 1.5, pb: 2.5, gap: 1.25, sgap: 0.4, fh: 8.5 },
  { maxH: 820, disp: [3.75, 13.5, 13], wpy: 1.1, pt: 1.25, pb: 2, gap: 1, sgap: 0.35, fh: 7.5 },
  { maxH: 740, disp: [3, 11, 10], wpy: 0.75, pt: 1, pb: 1.5, gap: 0.75, sgap: 0.3, fh: 6.5 },
  { maxH: 660, disp: [2.75, 9.5, 8], wpy: 0.5, pt: 0.75, pb: 1.25, gap: 0.625, sgap: 0.25, fh: 5.75 },
];

function tierFor(h) {
  return TIERS.filter((t) => h <= t.maxH).pop() ?? TIERS[0];
}

const clamp = (min, pref, max) => Math.min(Math.max(min, pref), max);

/** Rough text height: chars * avg advance / column width, rounded up. */
function lines(chars, fontPx, colPx, advance = 0.5) {
  return Math.max(1, Math.ceil((chars * fontPx * advance) / colPx));
}

function heroHeight(vw, vh) {
  const t = tierFor(vh);

  // Header: py-4 + row content + 1px rule
  const header = 32 + 20 + 1;

  // Wordmark: display size * 1.18 leading + token padding
  const display = clamp(t.disp[0] * REM, (t.disp[1] / 100) * vw, t.disp[2] * REM);
  const wordmark = display * 1.18 + t.wpy * REM * 2 + 1;

  // Content row columns
  const colW = (vw - 80) / 3 - 24;
  const introFont = clamp(1.5 * REM, 0.028 * vw, 2.25 * REM);
  const introH = lines(92, introFont, colW) * introFont * 1.35;
  const selectedWorkH = 17 + clamp(1.5 * REM, 0.02 * vw, 1.875 * REM) * 1.15;
  const leftCol = introH + t.gap * REM + selectedWorkH;

  const statusH = 17 + t.sgap * REM + 14 * 1.35 * 2 + t.sgap * REM + 12 * 1.6;
  const categoriesH = 4 * (14 * 1.4) + 3 * 8;
  const rightCol = statusH + t.gap * REM + categoriesH;

  const folderH = t.fh * REM + 12 + 19;

  const rowContent = Math.max(leftCol, rightCol, folderH);
  const row = t.pt * REM + rowContent + t.pb * REM + 1;

  return {
    tier: t.maxH === Infinity ? "base" : `<=${t.maxH}`,
    display: Math.round(display),
    header: Math.round(header),
    wordmark: Math.round(wordmark),
    row: Math.round(row),
    total: Math.round(header + wordmark + row),
  };
}

/** Screen size -> approximate usable viewport height after browser chrome. */
const CASES = [
  ["1920x1080", 1920, 950],
  ["1700x900", 1700, 780],
  ["1440x900", 1440, 780],
  ["1366x768", 1366, 650],
  ["1280x800", 1280, 680],
  ["1366x768 (no chrome)", 1366, 768],
  ["1280x800 (no chrome)", 1280, 800],
  ["1920x1080 (no chrome)", 1920, 1080],
];

console.log(
  "viewport".padEnd(24) +
    "tier".padEnd(8) +
    "name".padEnd(7) +
    "hdr".padEnd(6) +
    "word".padEnd(7) +
    "row".padEnd(7) +
    "total".padEnd(8) +
    "avail".padEnd(8) +
    "fits",
);
console.log("-".repeat(94));

let allFit = true;
for (const [label, vw, vh] of CASES) {
  const r = heroHeight(vw, vh);
  const fits = r.total <= vh;
  if (!fits) allFit = false;
  console.log(
    label.padEnd(24) +
      r.tier.padEnd(8) +
      String(r.display).padEnd(7) +
      String(r.header).padEnd(6) +
      String(r.wordmark).padEnd(7) +
      String(r.row).padEnd(7) +
      String(r.total).padEnd(8) +
      String(vh).padEnd(8) +
      (fits ? `YES (${vh - r.total}px spare)` : `NO (over by ${r.total - vh}px)`),
  );
}
console.log("\n" + (allFit ? "ALL VIEWPORTS FIT" : "SOME VIEWPORTS OVERFLOW"));
