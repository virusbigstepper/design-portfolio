"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Reveal
 *
 * Restrained entrance for a whole block as it enters the viewport:
 * opacity 0 -> 1 with a ~12px upward translate, once only.
 *
 * Deliberate constraints:
 * - reveals a BLOCK, not each element inside it, so there are no long
 *   staggered sequences
 * - never applied to the grid or background, only to content
 * - honours prefers-reduced-motion (globals.css forces [data-reveal] visible)
 * - if IntersectionObserver is unavailable the element is shown immediately
 *
 * The observer uses threshold 0 with a negative bottom rootMargin rather than a
 * percentage threshold: a percentage is unreliable for blocks taller than the
 * viewport (the archive page's gallery can never satisfy a 15% threshold), so
 * any intersection past the margin triggers the reveal.
 */
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const show = () => node.setAttribute("data-reveal", "shown");

    // No observer support, or motion is not wanted: show it straight away.
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      show();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show();
            observer.unobserve(entry.target); // animate once
          }
        }
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-reveal="" className={className}>
      {children}
    </div>
  );
}
