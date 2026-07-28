import { Instrument_Serif, Manrope } from "next/font/google";

/**
 * Font loading — single source of truth.
 *
 * Both faces are self-hosted automatically by next/font/google at build time
 * (no runtime request to Google), and each exposes a CSS custom property that
 * `globals.css` composes into the `--font-display` / `--font-sans` tokens.
 *
 * `display: "swap"` plus next/font's automatic size-adjust fallback metrics
 * keeps layout shift (CLS) at effectively zero during font load.
 */

/**
 * DISPLAY — Instrument Serif.
 * Used deliberately for ONE element: the "nilesh ranjan." wordmark (italic).
 * Its rarity is intentional; it is not a general heading face.
 * Instrument Serif ships a single weight (400) in normal + italic.
 */
export const fontDisplay = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

/**
 * INTERFACE / BODY — Manrope (variable).
 * Weight is left unspecified so the full variable axis loads in one file;
 * the type scale only ever uses 400 / 500 / 600.
 */
export const fontBody = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});
