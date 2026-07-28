"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * CursorTarget
 *
 * Wraps a major work preview and shows a small blue "view" / "open" label
 * that follows the pointer. Deliberately scoped:
 *
 * - NOT a global custom cursor; the default cursor is kept everywhere else
 * - disabled entirely on touch / coarse pointers (CSS + capability check)
 * - disabled under prefers-reduced-motion
 * - the label is monochrome blue, small, and carries no box or shadow
 *
 * Position is written straight to the transform via a ref so pointer movement
 * never triggers a React re-render.
 */
export function CursorTarget({
  children,
  label = "view",
  className = "",
}: {
  children: ReactNode;
  label?: string;
  className?: string;
}) {
  const labelRef = useRef<HTMLSpanElement>(null);
  const frame = useRef<number | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(finePointer && !reduced);
  }, []);

  useEffect(() => {
    return () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, []);

  const onPointerMove = (e: React.PointerEvent) => {
    if (!enabled) return;
    const { clientX, clientY } = e;
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const node = labelRef.current;
      if (node) {
        node.style.transform = `translate3d(${clientX + 14}px, ${clientY + 14}px, 0)`;
      }
    });
  };

  return (
    <div
      className={className}
      onPointerMove={onPointerMove}
      onPointerEnter={() => enabled && setVisible(true)}
      onPointerLeave={() => setVisible(false)}
    >
      {children}
      {enabled && (
        <span
          ref={labelRef}
          aria-hidden="true"
          className="cursor-label type-metadata text-[var(--color-accent)] tracking-wide"
          style={{ opacity: visible ? 1 : 0 }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
