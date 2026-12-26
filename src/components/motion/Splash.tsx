"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Splash (mock)
 *
 * Intro idea: a blue screen covers the homepage on arrival, the virus mark
 * fades in at center, then travels up into the mark that lives in the navbar
 * as the blue lifts, landing exactly on it so the hand-off is invisible.
 *
 * The landing spot is measured from the real nav mark at runtime, not written
 * into the CSS: the mark's position and size depend on the header layout, so
 * the splash reads the mark's own box and sets the travel and the scale from
 * it. That is why the animation is started by a class this component adds
 * (`splash-go`) rather than by the pre-paint `has-splash`: the target has to
 * be known before the first frame of the travel.
 *
 * The travel is a `transform` (translate + scale) and an `opacity`, nothing
 * else: animating `left`/`top` or the `filter` made the browser lay out and
 * repaint a 180px image every frame, which measured at 4-5 fps through the
 * move. Both ends of the travel are absolute pixel centres, so the landing is
 * pinned to the nav mark's own box and nothing that shifts the page (a
 * scrollbar going away, a late font) can move it.
 *
 * Gating lives in an inline script in app/layout.tsx (adds `has-splash` to
 * <html> before first paint, so there is no flash of the page underneath):
 * homepage only, once per session (sessionStorage), skipped entirely under
 * prefers-reduced-motion, forceable any time with ?splash for demos.
 *
 * This component only renders the markup and owns cleanup: the overlay goes
 * when the mark's own animation finishes, and the splash is marked seen and
 * scrolling restored. Clicking the overlay dismisses it early.
 *
 * Purely additive: VirusMark, the audio player and the name-click easter
 * egg are untouched; the overlay is temporary and removed from the flow.
 */
const SPLASH_MS = 4200; /* safety net only: the animation's finish event is what ends it */

export function Splash() {
  const pathname = usePathname();

  /* Measure the nav mark and start the animation.

     The read happens twice: once now, and once the display font has landed,
     because the header sits a few pixels lower before the font loads and a
     target measured too early lands the mark 8px low. The second read is
     invisible: the mark holds at center until 50% of the animation, so
     anything set before then is simply the number the travel uses. */
  useLayoutEffect(() => {
    if (pathname !== "/") return;
    const root = document.documentElement;
    if (!root.classList.contains("has-splash")) return;

    const splashMark = document.querySelector<HTMLElement>(".splash-mark");
    if (!splashMark) return;

    /* The copy is laid out at 180px (globals.css), and that is the number the
       landing scale is measured against. Taken as a value rather than read
       back from the DOM: once the animation is running, every width the DOM
       reports is already carrying the frame's scale. */
    const startWidth = 180;
    /* The nav mark's own width, 34px wherever it is shown (globals.css sets
       it on .nav-mark .virus-mark; below 420px it is hidden entirely). */
    const markWidth = 34;

    const setTarget = () => {
      const navMark = document.querySelector<HTMLImageElement>(".nav-mark .virus-mark");
      const header = document.querySelector<HTMLElement>("header");
      const mark = navMark?.getBoundingClientRect();
      /* Below 420px the navbar mark is display:none, so there is nothing to
         hand off to: the logo still travels up to where the mark sits on wider
         screens and fades out with the blue, rather than settling on an empty
         spot. Above that it lands on the mark itself. */
      const live = !!mark && mark.width > 0;
      const target =
        live && mark
          ? { left: mark.left, top: mark.top, width: markWidth, height: mark.height }
          : {
              left: (header?.getBoundingClientRect().left ?? 0) + 20,
              top:
                (header?.getBoundingClientRect().top ?? 0) +
                (header?.getBoundingClientRect().height ?? 0) / 2 -
                10,
              width: markWidth,
              height: 20,
            };
      splashMark.style.setProperty("--splash-cx", `${window.innerWidth / 2}px`);
      splashMark.style.setProperty("--splash-cy", `${window.innerHeight / 2}px`);
      splashMark.style.setProperty("--splash-tx", `${target.left + target.width / 2}px`);
      splashMark.style.setProperty("--splash-ty", `${target.top + target.height / 2}px`);
      splashMark.style.setProperty("--splash-s", `${target.width / startWidth}`);
      root.classList.toggle("splash-handoff", live);
    };

    setTarget();

    /* Start only once the header has stopped moving. The header sits 8px low
       until ~410ms after first paint (measured), and a target read before that
       lands the mark 8px low. So: wait for the font and for 600ms, and never
       longer than 900ms in case the font never resolves. The blue field is
       already up from first paint, so this is the blue-alone beat, not a
       blank screen. */
    let started = false;
    let cancelled = false;
    const start = () => {
      if (started || cancelled) return;
      started = true;
      setTarget();
      root.classList.add("splash-go");
    };
    const settle = new Promise<void>((resolve) => window.setTimeout(resolve, 600));
    const cap = window.setTimeout(start, 900);
    Promise.all([settle, document.fonts?.ready ?? Promise.resolve()]).then(start).catch(start);

    return () => {
      cancelled = true;
      window.clearTimeout(cap);
    };
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;
    const root = document.documentElement;
    if (!root.classList.contains("has-splash")) return;

    let cancelled = false;
    const finish = () => {
      root.classList.remove("has-splash", "splash-go", "splash-handoff");
      try {
        sessionStorage.setItem("nr-splash-seen", "1");
      } catch {
        /* storage unavailable: splash simply shows again next load */
      }
    };

    /* The overlay goes when the mark's own animation finishes, not on a guess
       at how long it takes: the animation starts after the font lands, so a
       fixed timer can land before the mark has arrived (which shows a jump). */
    const mark = document.querySelector<HTMLElement>(".splash-mark");
    let anim: Animation | null = null;
    let raf = 0;
    const attach = () => {
      if (cancelled) return;
      anim = mark?.getAnimations?.()[0] ?? null;
      if (anim) {
        anim.addEventListener("finish", finish);
        return;
      }
      raf = requestAnimationFrame(attach);
    };
    attach();

    const timer = window.setTimeout(finish, SPLASH_MS);
    const overlay = document.querySelector<HTMLElement>(".splash-overlay");
    overlay?.addEventListener("click", finish);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      anim?.removeEventListener("finish", finish);
      overlay?.removeEventListener("click", finish);
    };
  }, [pathname]);

  if (pathname !== "/") return null;

  return (
    <div className="splash-overlay" aria-hidden="true">
      {/* Same asset as the navbar mark, laid out at 180px so the browser
          rasterises it sharp at center and scaled down on the travel to land at
          the mark's own width. White the whole way: the colour never morphs
          mid-flight, it fades out on arrival as the blue lifts off the real
          mark underneath. */}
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
