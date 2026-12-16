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
      job: the page changes colour through custom properties, images, and a
      clipped gradient wordmark, and none of those interpolate on their own.
      The View Transitions API snapshots the page before and after and
      cross-fades the two images, which covers every surface in one pass.

      Where the browser has no support (Firefox today), or the visitor asked
      for reduced motion, the theme simply applies in the next frame — the
      change still works, it just does not animate.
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
      className="group flex items-center gap-1.5 type-nav text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] interactive focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-2 focus-visible:rounded-sm"
    >
      {dark ? (
        /* Sun: the light you would switch back to. */
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="text-[var(--color-accent)]">
          <circle cx="8" cy="8" r="3.1" stroke="currentColor" strokeWidth="1.1" />
          <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
            <path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M12.8 3.2l-1.1 1.1M4.3 11.7l-1.1 1.1" />
          </g>
        </svg>
      ) : (
        /* Crescent: the dark you would switch to. */
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="text-[var(--color-accent)]">
          <path
            d="M13.1 9.6A5.6 5.6 0 0 1 6.4 2.9a5.6 5.6 0 1 0 6.7 6.7Z"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {/* Fixed width: "dark" and "light" are different lengths, and during the
          cross-fade both frames are visible at once, so a width change would
          show the whole header shifting. Same box, whatever the word. */}
      <span className="hidden sm:inline-block w-[2.1rem] text-left">
        <span className="link-line">{dark ? "light" : "dark"}</span>
      </span>
    </button>
  );
}
