"use client";

import { useCallback, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { Artwork } from "@/data/archive";

/**
 * Lightbox
 *
 * A digital gallery view rather than a generic modal:
 * - sits on the portfolio's own off-white background, not a dark scrim
 * - artwork is sized to fit the viewport with no cropping (aspect preserved)
 * - metadata is minimal and sits beneath the work, never over it
 *
 * Interaction contract:
 * - Escape closes
 * - ArrowLeft / ArrowRight navigate
 * - clicking the backdrop closes; clicking the artwork does not
 * - focus is moved in on open, trapped while open, and restored on close
 * - background scroll is locked while open
 */
export function Lightbox({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: Artwork[];
  index: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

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

  /* Remember what had focus, move focus into the dialog, restore on close. */
  useEffect(() => {
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    return () => restoreFocusRef.current?.focus?.();
  }, []);

  /* Lock background scroll without shifting layout. */
  useEffect(() => {
    const { overflow, paddingRight } = document.body.style;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbar > 0) document.body.style.paddingRight = `${scrollbar}px`;
    return () => {
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
    };
  }, []);

  /* Keyboard: Escape, arrows, and a simple focus trap on Tab. */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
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
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], [tabindex]:not([tabindex="-1"])',
        );
        if (!focusables || focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose, goPrev, goNext]);

  if (!item) return null;

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — artwork ${index + 1} of ${count}`}
      className="lightbox-backdrop fixed inset-0 z-50 bg-[var(--color-bg)] flex flex-col"
      onClick={onClose}
    >
      {/* Top bar: counter + close. Clicks here must not fall through to the
          backdrop's close handler. */}
      <div
        className="flex items-center justify-between px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-4 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="type-metadata text-[var(--color-text-muted)] tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label="Close artwork view"
          className="group flex items-center gap-2 type-label text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] interactive"
        >
          <span>close</span>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path
              d="M2.5 2.5l7 7M9.5 2.5l-7 7"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      {/* Artwork — fits the viewport, never cropped. Clicks do not close. */}
      <figure
        className="lightbox-figure flex-1 min-h-0 flex flex-col items-center justify-center gap-5 px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] pb-2"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={item.src}
          alt={item.alt}
          className="archive-viewer-artwork"
          style={{ aspectRatio: item.ratio }}
        />
        <figcaption className="flex items-center gap-3 shrink-0">
          <span className="type-body text-[var(--color-text-primary)]">
            {item.title}
          </span>
          <span
            className="inline-block w-1 h-1 rounded-full bg-[var(--color-accent)]"
            aria-hidden="true"
          />
          <span className="type-label text-[var(--color-text-secondary)]">
            {item.type}
          </span>
          {item.year && (
            <span className="type-metadata text-[var(--color-text-muted)] tabular-nums">
              {item.year}
            </span>
          )}
        </figcaption>
      </figure>

      {/* Previous / next */}
      <div
        className="flex items-center justify-between px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-4 shrink-0"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous artwork"
          className="group flex items-center gap-2 type-label text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] interactive"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"
               className="link-nudge-back">
            <path d="M8.5 3L4.5 7l4 4" stroke="currentColor" strokeWidth="1.2"
                  strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>prev</span>
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next artwork"
          className="group flex items-center gap-2 type-label text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] interactive"
        >
          <span>next</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"
               className="link-nudge">
            <path d="M5.5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2"
                  strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  , document.body);
}
