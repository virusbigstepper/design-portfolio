"use client";

import { useMemo, useState } from "react";
import {
  archiveItems,
  archiveSequence,
  ARCHIVE_CATEGORIES,
  BEST_IDS,
  type ArchiveFilter,
} from "@/data/visualArchive";
import { ArchiveStack } from "./ArchiveStack";
import { ArchiveIndex } from "./ArchiveIndex";
import { ArchiveFocus } from "./ArchiveFocus";

/**
 * ArchiveBrowser
 *
 * Owns the archive's three modes and the layer structure that keeps them apart:
 *
 *   ARCHIVE INTRO      (in the page above this component)
 *   STICKY CATEGORY NAV  z-20, opaque page background, hairline underline
 *   ARCHIVE VIEWPORT     its own block, begins below the nav
 *   FOCUS MODE           z-100, the only layer allowed above global nav
 *
 * The overlap bug is fixed structurally, not with z-index alone: the stack lives
 * inside an `overflow-hidden` viewport, so a scaled or rotated card physically
 * cannot render outside it, and the viewport starts after the nav in normal
 * flow. z-index and the opaque background are belt-and-braces on top of that.
 *
 * Mode selection: "all" gets the stack, individual categories get the index.
 * Focus Mode always navigates the collection it was opened from.
 *
 * `initialCategory` lets a link land directly on a filter — the hero's
 * "04 Experiments" arrives as /archive?category=experiments — without
 * duplicating the archive as a separate page.
 */
export function ArchiveBrowser({
  initialCategory = "best",
}: {
  initialCategory?: ArchiveFilter;
}) {
  const [filter, setFilter] = useState<ArchiveFilter>(initialCategory);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  /** Counts derived from the data, never hardcoded. */
  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of archiveItems) {
      map.set(item.category, (map.get(item.category) ?? 0) + 1);
    }
    return map;
  }, []);

  /**
   * The active collection, in art-directed sequence order rather than raw file
   * order, so the deck opens with a deliberate mix rather than 29 banners in a
   * row. Focus Mode navigates exactly this list.
   */
  const collection = useMemo(() => {
    const byId = new Map(archiveItems.map((i) => [i.id, i]));
    const ordered = archiveSequence
      .map((s) => byId.get(s.id))
      .filter((i): i is NonNullable<typeof i> => Boolean(i));
    // Any item missing from the sequence still gets included.
    for (const item of archiveItems) {
      if (!ordered.some((o) => o.id === item.id)) ordered.push(item);
    }
    if (filter === "best") {
      return BEST_IDS.map((id) => byId.get(id)).filter(
        (i): i is NonNullable<typeof i> => Boolean(i),
      );
    }
    return filter === "all"
      ? ordered
      : ordered.filter((i) => i.category === filter);
  }, [filter]);

  const activeLabel =
    ARCHIVE_CATEGORIES.find((c) => c.id === filter)?.label ?? "all";

  return (
    <>
      {/* ---- STICKY CATEGORY NAV ------------------------------------------
          Opaque background so artwork can never show through, and a hairline
          rule to seal it against the content below. */}
      <nav
        aria-label="Filter archive"
        className="sticky top-0 z-20 bg-[var(--color-bg)] border-b border-[var(--color-grid-line)]"
      >
        <div className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-3 flex flex-wrap items-baseline gap-x-5 gap-y-2">
          {ARCHIVE_CATEGORIES.map((cat) => {
            const n =
              cat.id === "all"
                ? archiveItems.length
                : cat.id === "best"
                  ? BEST_IDS.length
                  : (counts.get(cat.id) ?? 0);
            if (n === 0) return null;
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setFilter(cat.id);
                  setOpenIndex(null);
                }}
                aria-pressed={active}
                className={`group type-label interactive ${
                  active
                    ? "text-[var(--color-accent)]"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                }`}
              >
                <span className={active ? "" : "link-line"}>{cat.label}</span>
                <span
                  className={`type-metadata tabular-nums ml-1.5 ${
                    active
                      ? "text-[var(--color-accent)]"
                      : "text-[var(--color-text-muted)]"
                  }`}
                >
                  {n}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* ---- ARCHIVE VIEWPORT ---------------------------------------------
          Begins below the nav in normal flow. Nothing here can reach upward. */}
      <div className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] pt-8 lg:pt-10 pb-16 lg:pb-24">
        <p className="type-metadata uppercase tracking-wider text-[var(--color-text-muted)] mb-5">
          {filter === "all" || filter === "best" ? "stack view" : `index view — ${activeLabel}`}
        </p>

        {filter === "all" || filter === "best" ? (
          <ArchiveStack items={collection} onOpen={setOpenIndex} />
        ) : (
          <ArchiveIndex
            items={collection}
            categoryLabel={activeLabel}
            onOpen={setOpenIndex}
          />
        )}
      </div>

      {/* ---- FOCUS MODE ---------------------------------------------------- */}
      {openIndex !== null && collection[openIndex] && (
        <ArchiveFocus
          items={collection}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </>
  );
}
