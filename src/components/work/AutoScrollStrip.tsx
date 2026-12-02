"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * AutoScrollStrip
 *
 * The brand-book horizontal strip, now advancing by itself: every DWELL_MS it
 * smoothly scrolls to the next spread (snap points still apply), then loops
 * back to the first after the last one.
 *
 * Rules so it never fights the visitor:
 *  - Only runs while the strip is on screen (IntersectionObserver).
 *  - Pauses the moment the visitor interacts (hover, wheel, touch, drag,
 *    keyboard focus) and resumes RESUME_MS after the last interaction.
 *  - Never runs under prefers-reduced-motion; the strip stays manual.
 *  - Never runs when the tab is hidden.
 */
const DWELL_MS = 3500;
const RESUME_MS = 7000;

export function AutoScrollStrip({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let visible = false;
    let paused = false;
    let hovering = false;
    let resumeTimer = 0;
    let tick = 0;

    const items = () => Array.from(el.children) as HTMLElement[];

    const advance = () => {
      if (!visible || paused || hovering || document.hidden) return;
      const kids = items();
      if (kids.length < 2) return;
      const pad = parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0;
      const left = el.scrollLeft;
      const max = el.scrollWidth - el.clientWidth;
      // Next spread whose snap position is clearly ahead of where we are.
      const next = kids.find((k) => k.offsetLeft - pad > left + 8);
      if (!next || left >= max - 4) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollTo({
          left: Math.min(next.offsetLeft - pad, max),
          behavior: "smooth",
        });
      }
    };

    const start = () => {
      window.clearInterval(tick);
      tick = window.setInterval(advance, DWELL_MS);
    };

    const userTouched = () => {
      paused = true;
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        paused = false;
        start();
      }, RESUME_MS);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else window.clearInterval(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);

    const enter = () => (hovering = true);
    const leave = () => {
      hovering = false;
      start();
    };
    el.addEventListener("mouseenter", enter);
    el.addEventListener("mouseleave", leave);
    el.addEventListener("wheel", userTouched, { passive: true });
    el.addEventListener("touchstart", userTouched, { passive: true });
    el.addEventListener("pointerdown", userTouched);
    el.addEventListener("keydown", userTouched);
    el.addEventListener("focusin", userTouched);

    return () => {
      io.disconnect();
      window.clearInterval(tick);
      window.clearTimeout(resumeTimer);
      el.removeEventListener("mouseenter", enter);
      el.removeEventListener("mouseleave", leave);
      el.removeEventListener("wheel", userTouched);
      el.removeEventListener("touchstart", userTouched);
      el.removeEventListener("pointerdown", userTouched);
      el.removeEventListener("keydown", userTouched);
      el.removeEventListener("focusin", userTouched);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
