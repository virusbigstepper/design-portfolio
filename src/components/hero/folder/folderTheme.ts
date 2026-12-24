/**
 * Shared geometry, colour derivation and motion constants for the Finder folder.
 *
 * Keeping these in one module means <Folder>, <FolderLid> and <ProjectPreview>
 * all agree on where the front panel's top edge sits — which is
 * what makes the slots read as being *inside* the folder rather than floating
 * near it.
 */

/** The blue macOS uses for Finder folders. */
export const MACOS_FOLDER_BLUE = "#53A8E2";

/**
 * All values are px in the folder's own coordinate space, matching the SVG
 * viewBox below. Tuned for a 300 x 226 folder — roughly the 1.33:1 ratio of the
 * macOS Finder folder icon.
 */
export const FOLDER = {
  width: 300,
  height: 226,
  /** Top edge of the back sheet's main body (below the raised tab). */
  bodyTop: 38,
  /** Top edge of the front panel — the "lid" that hinges open. */
  lidTop: 60,
  cardWidth: 110,
  cardHeight: 142,
  /** Layout top of each card, just under the lid's edge. */
  cardTop: 66,
  /** Extra px cards sit *below* their layout top when closed, so no sliver
   *  of a card can peek above the lid at rest. */
  cardRestY: 10,
  /**
   * Transparent space reserved above the folder. The raised cards rise past the
   * folder's own top edge, and this keeps them inside the hover region — without
   * it, moving the pointer onto a raised card would exit the folder's box and
   * flip-flop the animation.
   */
  headroom: 48,
  /**
   * How far the front panel's top edge drops when the folder opens. Applied by
   * shrinking the panel's height from a bottom anchor, so the folder's base
   * stays put instead of sliding out from under the back sheet.
   */
  lidDrop: 16,
} as const;

export const LID_HEIGHT = FOLDER.height - FOLDER.lidTop;

/**
 * Back sheet outline, including the raised tab on the left and the S-curve
 * that eases it down to the main top edge. Hand-tuned for the 300 x 226
 * viewBox — the curve is the detail that separates "Finder folder" from
 * "two rounded rectangles".
 */
export const BACK_SHEET_PATH = `
  M 10 2
  L 114 2
  C 126 2 129 7 133 16
  L 140 28
  C 144 35 150 38 160 38
  L 286 38
  A 14 14 0 0 1 300 52
  L 300 206
  A 20 20 0 0 1 280 226
  L 20 226
  A 20 20 0 0 1 0 206
  L 0 12
  A 10 10 0 0 1 10 2
  Z
`;

/**
 * Where each card lands when the folder opens. Order: left, middle, right.
 * Spread is 88px between centres against a 110px card, so neighbours still
 * overlap by ~22px and every card keeps its base tucked behind the front panel.
 */
export const CARD_TARGETS = [
  { x: -104, y: -50, rotate: -13 },
  { x: 0, y: -70, rotate: 0 },
  { x: 104, y: -46, rotate: 13 },

] as const;

/**
 * Where the cards sit when they rise out of the folder on hover.
 *
 * Their tops stay *below* `bodyTop`, so the whole card sits inside the back
 * sheet's silhouette: nothing overhangs the folder's left or right edge, and
 * the card is read as a sheet standing in the pocket between the back sheet and
 * the front panel, showing only the strip above the lid's top edge (`lidTop`).
 * Offsets are from the card's layout top (`cardTop`), in folder px.
 */
export const PEEK_TARGETS = [
  { x: -78, y: -32, rotate: -3.4 },
  { x: 0, y: -42, rotate: 0.6 },
  { x: 78, y: -30, rotate: 3 },
] as const;

/** The single spring every part of the interaction shares. */
export const SPRING = {
  type: "spring",
  stiffness: 620,
  damping: 40,
} as const;

/* ------------------------------------------------------------------ colour */

interface RGB {
  r: number;
  g: number;
  b: number;
}

const WHITE: RGB = { r: 255, g: 255, b: 255 };
const BLACK: RGB = { r: 0, g: 0, b: 0 };
const FALLBACK: RGB = { r: 98, g: 180, b: 234 };

function parseHex(hex: string): RGB {
  let value = hex.trim().replace(/^#/, "");

  if (value.length === 3) {
    value = value
      .split("")
      .map((char) => char + char)
      .join("");
  }

  if (!/^[0-9a-f]{6}$/i.test(value)) return FALLBACK;

  const int = Number.parseInt(value, 16);
  return { r: (int >> 16) & 255, g: (int >> 8) & 255, b: int & 255 };
}

function mix(from: RGB, to: RGB, amount: number): RGB {
  return {
    r: Math.round(from.r + (to.r - from.r) * amount),
    g: Math.round(from.g + (to.g - from.g) * amount),
    b: Math.round(from.b + (to.b - from.b) * amount),
  };
}

const css = ({ r, g, b }: RGB, alpha = 1) =>
  alpha === 1 ? `rgb(${r} ${g} ${b})` : `rgb(${r} ${g} ${b} / ${alpha})`;

export interface FolderPalette {
  backTop: string;
  backBottom: string;
  backStroke: string;
  tabSheen: string;
  frontTop: string;
  frontMid: string;
  frontBottom: string;
  frontStroke: string;
  frontEdge: string;
  frontInnerShade: string;
  contactShade: string;
  dropShadow: string;
  groundShadow: string;
  labelPill: string;
}

/**
 * Derives the full folder palette from one base colour, so `folderColor` alone
 * retints every surface coherently instead of only the body.
 */
export function buildPalette(baseColor: string): FolderPalette {
  const base = parseHex(baseColor);
  const light = (amount: number) => mix(base, WHITE, amount);
  const dark = (amount: number) => mix(base, BLACK, amount);

  return {
    // Back sheet reads slightly deeper and duller than the front panel.
    backTop: css(light(0.34)),
    backBottom: css(light(0.1)),
    backStroke: css(dark(0.16), 0.4),
    tabSheen: css(light(0.82), 0.55),

    // Front panel: bright at the top edge, easing into the base colour.
    frontTop: css(light(0.54)),
    frontMid: css(light(0.32)),
    frontBottom: css(light(0.04)),
    frontStroke: css(dark(0.14), 0.32),
    // The crisp light line along the lid's top edge — the key Finder cue.
    frontEdge: css(light(0.88), 0.9),
    frontInnerShade: css(dark(0.55), 0.12),

    contactShade: css(dark(0.72), 0.16),
    dropShadow: css(dark(0.68), 0.22),
    groundShadow: css(dark(0.75), 0.18),
    labelPill: css(light(0.06)),
  };
}
