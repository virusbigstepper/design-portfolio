"use client";

import { useEffect, useRef, useState } from "react";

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
 */
const STORAGE_KEY = "nr-theme";

export function ThemeToggle() {
  // `dark` is the page's theme; `flipped` is what the little sky shows. They
  // are separate so the object can turn over after the page has changed.
  const [dark, setDark] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const inFlight = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    setDark(isDark);
    setFlipped(isDark);
    return () => window.clearTimeout(timer.current);
  }, []);

  const toggle = () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    const showFlipped = () => setFlipped(next === "dark");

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
      The page is a cross-fade, not a snap. A CSS transition cannot do this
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

    /*
      The little sky cannot turn over during the cross-fade. The fade is a
      snapshot of the whole viewport, and Chromium skips CSS transitions
      inside the transition callback, so the object would either dissolve
      with the page or jump. A named view-transition element does not help
      either: it is cut out of the root snapshot and hidden while the fade
      runs, which leaves a hole in the header.

      So the flip waits for the fade to land, on a fixed timer rather than on
      the transition's promise: Safari can settle that promise early, and the
      flip would then run hidden under the snapshot and look like a snap.
      The timer is a little longer than the 280ms fade, so the object starts
      turning over just as the page arrives.
    */
    window.clearTimeout(timer.current);

    if (doc.startViewTransition && !reduced && !inFlight.current) {
      inFlight.current = true;
      doc.startViewTransition(apply);
      timer.current = window.setTimeout(() => {
        inFlight.current = false;
        showFlipped();
      }, 300);
    } else {
      apply();
      showFlipped();
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={dark}
      data-sw={flipped ? "dark" : "light"}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      title={dark ? "Switch to light theme" : "Switch to dark theme"}
      className="theme-switch interactive focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-2 focus-visible:rounded-full"
    >
      {/* A drawn object, not a hairline control: a small sky you flip over.
          Day is a sky-blue track with two drifting clouds and a white sun
          parked at the right end. Night is a deep indigo track with a pale
          moon parked at the left, a few stars that twinkle, and two slow
          streaks falling through them. The disc travels between the ends.

          It is deliberately the one saturated object in the header, the same
          way the folder is the one saturated object in the hero: on paper
          white a hairline control disappeared, and colour is what makes it
          findable. Everything else in the header stays ink and grey.

          The motion is weather, not decoration: the clouds drift a couple of
          pixels, the streaks cross in six seconds. Cheap by construction —
          transform and opacity only, on a handful of elements — and the group
          that is hidden is paused. */}
      <span className="theme-switch-track" aria-hidden="true">
        {/* Two skies stacked: the day gradient is a layer that fades away, so
            the sky itself changes over the same beat as the disc. A gradient
            cannot be relied on to interpolate, and a snap here was visible. */}
        <span className="theme-switch-day" />
        <svg className="theme-switch-sky" viewBox="0 0 52 28" width="52" height="28">
          <g className="sky-clouds" fill="#ffffff">
            <g className="cloud cloud-a">
              <path d="M9.2 10.4h5.9a1.9 1.9 0 0 0 .2-3.8 2.9 2.9 0 0 0-5.5-.7 2.4 2.4 0 0 0-.6 4.5Z" opacity="0.95" />
            </g>
            <g className="cloud cloud-b">
              <path d="M15.6 19.6h7.1a2.1 2.1 0 0 0 .2-4.2 3.2 3.2 0 0 0-6.1-.8 2.7 2.7 0 0 0-1.2 5Z" opacity="0.95" />
            </g>
          </g>
          <g className="sky-stars" fill="#ffffff">
            <circle className="star star-1" cx="31" cy="8.5" r="0.9" />
            <circle className="star star-2" cx="38.5" cy="14" r="0.7" />
            <circle className="star star-3" cx="33" cy="19.5" r="0.6" />
            <circle className="star star-4" cx="43" cy="9" r="0.5" />
            <circle className="star star-5" cx="45.5" cy="17.5" r="0.6" />
            <circle className="star star-6" cx="36" cy="6" r="0.45" />
          </g>
          <g className="sky-fall" stroke="#ffffff" strokeWidth="0.7" strokeLinecap="round">
            <line className="streak streak-a" x1="46" y1="1" x2="43.4" y2="3.6" />
            <line className="streak streak-b" x1="40" y1="-2" x2="37.4" y2="0.6" />
          </g>
        </svg>
        <span className="theme-switch-disc">
          <span className="theme-switch-craters" />
        </span>
      </span>
    </button>
  );
}
