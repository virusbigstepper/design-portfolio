"use client";

import { useEffect, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import type { ArchiveItem } from "@/data/visualArchive";

/**
 * ArchiveIndex — the per-category view.
 *
 * A numbered editorial index, the kind a studio uses to list projects. It is
 * deliberately NOT the stack: categories are small enough to read as a list, and
 * a list is the fastest way to scan them.
 *
 * Desktop: hovering (or keyboard-focusing) a row shows that piece as a large
 * preview anchored on the right. The preview does not follow the cursor — it
 * holds its position and cross-fades, which keeps it editorial rather than
 * gimmicky. The outgoing preview lifts and fades, the incoming one settles down
 * into place.
 *
 * Touch: there is no hover, so each row carries its own small thumbnail and
 * tapping opens Focus Mode directly. The anchored preview is hidden.
 */
export function ArchiveIndex({
  items,
  categoryLabel,
  onOpen,
}: {
  items: ArchiveItem[];
  categoryLabel: string;
  onOpen: (index: number) => void;
}) {
  const [active, setActive] = useState(0);
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  }, []);

  // Reset when the category changes so the preview matches the new list.
  useEffect(() => {
    setActive(0);
  }, [categoryLabel]);

  const previewItem = items[active];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
      {/* Index list */}
      <div className="lg:col-span-6 xl:col-span-5">
        <div className="flex items-baseline justify-between pb-4 mb-2 border-b border-[var(--color-grid-line)]">
          <h2 className="type-body text-[var(--color-text-primary)]">
            {categoryLabel}
          </h2>
          <span className="type-metadata text-[var(--color-text-muted)] tabular-nums">
            {items.length}
          </span>
        </div>

        {/* Tight stagger, driven by a single observer on the list. Rows settle
            once and stay put — nothing re-animates on further scrolling. */}
        <Reveal>
          <ul>
            {items.map((item, i) => {
              const isActive = canHover && i === active;
              return (
                <li key={item.id} className="stagger-child">
                <button
                  type="button"
                  onClick={() => onOpen(i)}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  aria-label={`View ${item.title} — ${item.category}`}
                  className={`arc-row group w-full flex items-center gap-4 py-2 text-left interactive ${
                    isActive ? "text-[var(--color-accent)]" : ""
                  }`}
                >
                  {/* Active marker — a small blue dot, no row background. */}
                  <span
                    aria-hidden="true"
                    className={`shrink-0 w-1 h-1 rounded-full transition-opacity ${
                      isActive
                        ? "bg-[var(--color-accent)] opacity-100"
                        : "bg-[var(--color-accent)] opacity-0"
                    }`}
                  />

                  <span
                    className={`type-metadata tabular-nums shrink-0 ${
                      isActive
                        ? "text-[var(--color-accent)]"
                        : "text-[var(--color-text-muted)]"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Touch devices get a thumbnail in-row instead of a hover preview. */}
                  {!canHover && (
                    <span className="shrink-0 w-10 h-10 overflow-hidden">
                      {item.kind === "video" ? (
                        <video
                          src={item.src}
                          muted
                          playsInline
                          preload="metadata"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <img
                          src={item.src}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      )}
                    </span>
                  )}

                  <span
                    className={`type-body-sm flex-1 min-w-0 truncate ${
                      isActive
                        ? "text-[var(--color-accent)]"
                        : "text-[var(--color-text-primary)]"
                    }`}
                  >
                    {item.title}
                  </span>

                  {/* Real metadata only — category and the artwork's true size. */}
                  <span
                    className={`type-metadata tabular-nums shrink-0 hidden sm:block ${
                      isActive
                        ? "text-[var(--color-accent)]"
                        : "text-[var(--color-text-muted)]"
                    }`}
                  >
                    {item.category.replace(/s$/, "")} · {item.width}&#215;{item.height}
                  </span>
                </button>
              </li>
            );
          })}
          </ul>
        </Reveal>
      </div>

      {/* Anchored preview — desktop only, never follows the cursor. */}
      {canHover && previewItem && (
        <div
          className="hidden lg:flex lg:col-span-6 xl:col-span-7 items-start justify-center"
          aria-hidden="true"
        >
          <div
            className="sticky top-32 flex items-center justify-center w-full"
            style={{ height: "min(62vh, 620px)" }}
          >
            {/* key restarts the cross-fade on every change */}
            <figure key={previewItem.id} className="arc-preview h-full flex items-center justify-center">
              {previewItem.kind === "video" ? (
                <video
                  src={previewItem.src}
                  muted
                  loop
                  autoPlay
                  playsInline
                  preload="metadata"
                  className="max-h-full max-w-full w-auto h-auto object-contain"
                />
              ) : (
                <img
                  src={previewItem.src}
                  alt=""
                  width={previewItem.width}
                  height={previewItem.height}
                  decoding="async"
                  className="max-h-full max-w-full w-auto h-auto object-contain"
                />
              )}
            </figure>
          </div>
        </div>
      )}
    </div>
  );
}
