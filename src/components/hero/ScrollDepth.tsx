"use client";

import { useEffect, type RefObject } from "react";

/**
 * ScrollDepth (MOCK)
 *
 * Publishes the page's scroll offset onto the hero as `--sy`, so CSS can move
 * three layers at three slightly different rates: the grid slowest, the folder
 * a little slower than the page, the type a touch faster. The separation is
 * what reads as depth; nothing here animates anything on its own.
 *
 * One rAF per frame at most, written straight onto the element as a custom
 * property, so scrolling never forces a React render or a layout read. Under
 * reduced motion the value stays at 0 and the hero is a flat page again.
 */
export function ScrollDepth({ host }: { host: RefObject<HTMLElement | null> }) {
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = -1;

    const write = () => {
      raf = 0;
      const y = Math.max(0, window.scrollY || 0);
      if (y === last) return;
      last = y;
      el.style.setProperty("--sy", String(Math.round(y)));
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(write);
    };

    write();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      el.style.removeProperty("--sy");
    };
  }, [host]);

  return null;
}
