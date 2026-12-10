import { Manrope, Source_Serif_4, Space_Grotesk } from "next/font/google";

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
 * DISPLAY — Space Grotesk (variable 300-700).
 * Used deliberately for ONE element: the "nilesh ranjan." wordmark.
 * Its rarity is intentional; it is not a general heading face.
 * Space Grotesk ships upright only — the wordmark's italic is the browser's
 * synthesized oblique, accepted as part of the chosen look.
 */
export const fontDisplay = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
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

/**
 * QUOTE SERIF — Source Serif 4 (variable).
 * Used deliberately for ONE thing: the epigraph quote block. Interface text
 * stays Manrope/Space Grotesk, so the serif reads as an editorial aside.
 */
export const fontSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});
