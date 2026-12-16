"use client";

import { useEffect, useState } from "react";

/**
 * ThemeToggle
 *
 * Light is the default for anyone who has not chosen. A click flips
 * `data-theme` on <html>, which is all the dark stylesheet keys off, and
 * remembers the choice in localStorage under `nr-theme`.
 *
 * The choice is applied before first paint by the inline gate in
 * app/layout.tsx, so a returning dark visitor never sees a white flash. This
 * component only owns the button: its state is read from the DOM on mount,
 * never guessed on the server.
 *
 * The label says what the click does ("dark" while the site is light), which
 * is the same convention the header's music control uses ("play music").
 */
const STORAGE_KEY = "nr-theme";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.getAttribute("data-theme") === "dark");
  }, []);

  const toggle = () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";

    const apply = () => {
      if (next === "dark") {
        document.documentElement.setAttribute("data-theme", "dark");
      } else {
        document.documentElement.removeAttribute("data-theme");
      }
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* storage unavailable: the theme still applies for this page */
      }
      setDark(next === "dark");
    };

    /*
      The switch is a cross-fade, not a snap. A CSS transition cannot do this
      job: the page changes colour through custom properties, and neither
      images nor the clipped-gradient wordmark interpolate on their own.
      The View Transitions API snapshots the page before and after and
      cross-fades the two, so every surface moves together.

      Without support (Firefox today) or under reduced motion, the theme
      applies in the next frame — it still works, it just does not animate.
    */
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (doc.startViewTransition && !reduced) {
      doc.startViewTransition(apply);
    } else {
      apply();
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="theme-switch interactive focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-2 focus-visible:rounded-full"
    >
      {/* The pill: a hairline track in the page's own ink, with one disc that
          travels from the light end to the dark end. The disc carries a sun in
          light and a crescent in dark, drawn at 8px so it reads as a glyph
          rather than an illustration. No glow, no gradient, no stars: the
          object is the idea, the rendering stays paper and ink. */}
      <span className="theme-switch-track" aria-hidden="true">
        <span className="theme-switch-disc">
          {dark ? (
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
              <path d="M6.6 4.9A3.1 3.1 0 0 1 3.1 1.4a3.1 3.1 0 1 0 3.5 3.5Z" fill="var(--color-bg)" />
            </svg>
          ) : (
            <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
              <circle cx="4" cy="4" r="1.7" fill="var(--color-bg)" />
              <g stroke="var(--color-bg)" strokeWidth="0.9" strokeLinecap="round">
                <path d="M4 .6v.8M4 6.6v.8M.6 4h.8M6.6 4h.8M1.6 1.6l.6.6M5.8 5.8l.6.6M6.4 1.6l-.6.6M2.2 5.8l-.6.6" />
              </g>
            </svg>
          )}
        </span>
      </span>
    </button>
  );
}
