"use client";

import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { ArchiveItem } from "@/data/visualArchive";

/**
 * ArchiveFocus — Focus Mode.
 *
 * The one place in the portfolio that leaves the off-white system: a near-black
 * charcoal field so the artwork carries all the light. Deliberately sits ABOVE
 * the global navigation (z-index 100) and locks body scroll while open.
 *
 * Artwork sizing: constrained on BOTH axes with object-contain, so a 0.707
 * poster maximises height, a 3:1 header maximises width, and a square balances
 * the two. Never cropped, never upscaled past its own pixels.
 *
 * Navigation cycles the collection it was opened from — the full archive from
 * Stack view, or just that category from Index view.
 *
 * Controls: prev / next / close, ArrowLeft, ArrowRight, Escape, and clicking
 * the background. Focus is trapped and restored.
 */
export function ArchiveFocus({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: ArchiveItem[];
  index: number;
  onClose: () => void;
  onNavigate: (next: number) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  const item = items[index];
  const count = items.length;

  const goPrev = useCallback(
    () => onNavigate((index - 1 + count) % count),
    [index, count, onNavigate],
  );
  const goNext = useCallback(
    () => onNavigate((index + 1) % count),
    [index, count, onNavigate],
  );

  useEffect(() => {
    restoreRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    return () => restoreRef.current?.focus?.();
  }, []);

  /* Lock body scroll without shifting layout. */
  useEffect(() => {
    const { overflow, paddingRight } = document.body.style;
    const bar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (bar > 0) document.body.style.paddingRight = `${bar}px`;
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, []);

  /* Keyboard: Escape, arrows, focus trap. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Leave arrows alone when the video's own controls have focus.
      if (
        e.target instanceof HTMLElement &&
        e.target.tagName === "VIDEO" &&
        (e.key === "ArrowLeft" || e.key === "ArrowRight")
      ) {
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === "Tab") {
        const f = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button, video, [href], [tabindex]:not([tabindex="-1"])',
        );
        if (!f?.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, goPrev, goNext]);

  if (!item) return null;

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — ${index + 1} of ${count}`}
      className="focus-mode fixed inset-0 z-[100] flex flex-col"
      onClick={onClose}
    >
      {/* Top: counter + category, close */}
      <div
        className="flex items-center justify-between px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-4 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-4">
          <span className="type-metadata text-[var(--color-accent)] tabular-nums">
            {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
          <span className="type-metadata uppercase tracking-wider text-white/55">
            {item.category.replace(/s$/, "")}
          </span>
        </div>

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close viewer"
          className="flex items-center justify-center w-7 h-7 text-white/60 hover:text-white interactive"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.2"
                  strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {/* Artwork */}
      <div className="flex-1 min-h-0 flex items-center gap-2 lg:gap-6 px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)]">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          aria-label="Previous piece"
          className="hidden md:flex items-center justify-center w-9 h-9 shrink-0 text-white/45 hover:text-white interactive"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M11 4L6 9l5 5" stroke="currentColor" strokeWidth="1.3"
                  strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* key restarts the subtle enter animation on every navigation */}
        <figure
          key={item.id}
          className="focus-art flex-1 min-w-0 min-h-0 self-stretch flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          {item.kind === "video" ? (
            <video
              src={item.src}
              controls
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={item.title}
              className="archive-viewer-artwork"
            />
          ) : (
            <img
              src={item.full}
              alt={item.title}
              width={item.width}
              height={item.height}
              style={{ aspectRatio: item.ratio }}
              className="archive-viewer-artwork"
            />
          )}
        </figure>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          aria-label="Next piece"
          className="hidden md:flex items-center justify-center w-9 h-9 shrink-0 text-white/45 hover:text-white interactive"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M7 4l5 5-5 5" stroke="currentColor" strokeWidth="1.3"
                  strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Bottom: title + controls */}
      <div
        className="flex items-center justify-between gap-4 px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-4 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="type-label text-white/70 truncate">{item.title}</span>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous piece"
            className="group flex items-center gap-2 type-label text-white/55 hover:text-white interactive md:hidden"
          >
            <span>prev</span>
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next piece"
            className="group flex items-center gap-2 type-label text-white/55 hover:text-white interactive md:hidden"
          >
            <span>next</span>
          </button>
          <span className="type-metadata text-white/35 hidden md:inline">
            esc to close
          </span>
        </div>
      </div>
    </div>
  , document.body);
}
