"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Splash (mock)
 *
 * Intro idea: a blue screen covers the homepage on arrival, the virus mark
 * fades in at center, then travels down to its real resting spot at the
 * bottom-right as the blue lifts, revealing the page with the persistent
 * VirusMark already sitting exactly where the splash copy landed.
 *
 * Gating lives in an inline script in app/layout.tsx (adds `has-splash` to
 * <html> before first paint, so there is no flash of the page underneath):
 * homepage only, once per session (sessionStorage), skipped entirely under
 * prefers-reduced-motion, forceable any time with ?splash for demos.
 *
 * This component only renders the markup and owns cleanup: after the CSS
 * sequence finishes (~1.3s + buffer) it removes the class, marks the splash
 * seen and restores scrolling. Clicking the overlay dismisses it early.
 *
 * Purely additive: VirusMark, the audio player and the name-click easter
 * egg are untouched; the overlay is temporary and removed from the flow.
 */
const SPLASH_MS = 2700;

export function Splash() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;
    const root = document.documentElement;
    if (!root.classList.contains("has-splash")) return;

    const finish = () => {
      root.classList.remove("has-splash");
      try {
        sessionStorage.setItem("nr-splash-seen", "1");
      } catch {
        /* storage unavailable: splash simply shows again next load */
      }
    };

    const timer = window.setTimeout(finish, SPLASH_MS);
    const overlay = document.querySelector<HTMLElement>(".splash-overlay");
    overlay?.addEventListener("click", finish);
    return () => {
      window.clearTimeout(timer);
      overlay?.removeEventListener("click", finish);
    };
  }, [pathname]);

  if (pathname !== "/") return null;

  return (
    <div className="splash-overlay" aria-hidden="true">
      {/* Same asset as the persistent VirusMark so the landing reads as the
          mark "dropping" into its corner. Laid out at 180px (scaled down by CSS) so
          the travel ends exactly on the live control underneath. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/personal/virus.png"
        alt=""
        width={1532}
        height={857}
        draggable={false}
        className="splash-mark select-none"
      />
    </div>
  );
}
