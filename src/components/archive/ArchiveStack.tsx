"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ArchiveItem } from "@/data/visualArchive";

/**
 * ArchiveStack — the "all" view.
 *
 * A horizontal deck of every piece in the archive, standing on a shared
 * baseline like prints leaning in a plan chest. It occupies roughly one
 * viewport section instead of several screens of masonry.
 *
 * Why it does not read as a carousel:
 * - Every piece keeps its true aspect ratio. Heights are banded by family, so
 *   posters stand tall, covers sit lower, banners are short and wide. Nothing
 *   is boxed to a common size.
 * - Cards overlap by a deterministic but irregular amount, and carry small
 *   deterministic rotation and vertical offset, so the row is never
 *   mathematically even.
 * - The deck parts around the focused piece rather than sliding uniformly.
 *
 * Geometry is computed once from the item list and is fully deterministic —
 * no randomness, so the deck looks identical on every render.
 *
 * Input: vertical wheel is translated to horizontal travel, but ONLY while the
 * pointer is over the deck AND the deck has somewhere left to travel; at either
 * end the page scrolls normally, so the user is never trapped. Drag, touch,
 * arrow keys and tabbing all work too.
 */

/* Height of each family as a fraction of the deck height. Mixed heights are
   what make the row feel like physical objects rather than cards. */
const HEIGHT_BAND: Record<string, number> = {
  poster: 1,
  print: 0.97,
  cover: 0.74,
  graphic: 0.56,
  banner: 0.3,
  tall: 1,
};

/** Overlap as a fraction of the card's own width. Cycled, so spacing is uneven. */
const OVERLAP = [0.3, 0.24, 0.36, 0.28, 0.4, 0.22, 0.34, 0.26];
/** Small deterministic tilt, in degrees. */
const TILT = [-0.8, 0.5, -0.3, 1, -1.1, 0.4, 0.9, -0.5, 0.2, -0.9];
/** Small deterministic vertical offset, in px. */
const RISE = [0, -4, 2, -7, 3, -2, 5, -5, 1, -3];

function familyOf(item: ArchiveItem) {
  const r = item.ratio;
  if (r > 2.5) return "banner";
  if (r < 0.62) return "tall";
  if (r <= 0.81) return item.width >= 4000 ? "print" : "poster";
  if (Math.abs(r - 1) < 0.02) return item.width >= 1080 ? "cover" : "graphic";
  return "poster";
}

interface Placed {
  item: ArchiveItem;
  /** px */
  width: number;
  height: number;
  centre: number;
  tilt: number;
  rise: number;
}

export function ArchiveStack({
  items,
  onOpen,
}: {
  items: ArchiveItem[];
  onOpen: (index: number) => void;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [deckHeight, setDeckHeight] = useState(360);
  const [viewportWidth, setViewportWidth] = useState(1200);
  const [focus, setFocus] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [reduced, setReduced] = useState(false);

  /* Animated scrub position, in deck pixels. `target` is where we want to be,
     `shown` eases toward it each frame. */
  const target = useRef(0);
  const shown = useRef(0);
  const raf = useRef<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef({ x: 0, offset: 0 });
  /** True once a pointer gesture has travelled far enough to be a drag. */
  const movedRef = useRef(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  /* Measure the viewport and pick a deck height that fits it. */
  useEffect(() => {
    const node = viewportRef.current;
    if (!node) return;
    const measure = () => {
      const w = node.clientWidth;
      setViewportWidth(w);
      // Deck grows with width but stays inside one viewport section.
      const h = Math.max(200, Math.min(w * 0.32, Math.round(window.innerHeight * 0.52), 460));
      setDeckHeight(h);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(node);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  /* Deterministic geometry for the whole deck. */
  const placed = useMemo<Placed[]>(() => {
    let cursor = 0;
    return items.map((item, i) => {
      const band = HEIGHT_BAND[familyOf(item)] ?? 0.8;
      const height = Math.round(deckHeight * band);
      const width = Math.round(height * item.ratio);
      if (i > 0) cursor -= Math.round(width * OVERLAP[i % OVERLAP.length]);
      const centre = cursor + width / 2;
      cursor += width;
      return {
        item,
        width,
        height,
        centre,
        tilt: TILT[i % TILT.length],
        rise: RISE[i % RISE.length],
      };
    });
  }, [items, deckHeight]);

  const minOffset = placed.length ? placed[0].centre : 0;
  const maxOffset = placed.length ? placed[placed.length - 1].centre : 0;

  const clamp = useCallback(
    (v: number) => Math.max(minOffset, Math.min(maxOffset, v)),
    [minOffset, maxOffset],
  );

  /* Start centred on the first piece whenever the geometry changes. */
  useEffect(() => {
    target.current = clamp(target.current || minOffset);
    shown.current = target.current;
  }, [clamp, minOffset]);

  /* Eased follow. One rAF loop for the whole deck. */
  const tick = useCallback(() => {
    const diff = target.current - shown.current;
    if (Math.abs(diff) < 0.4) {
      shown.current = target.current;
      raf.current = null;
    } else {
      shown.current += diff * 0.16; // critically-damped feel, no overshoot
      raf.current = requestAnimationFrame(tick);
    }

    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${
        viewportWidth / 2 - shown.current
      }px, 0, 0)`;
    }

    // Focused piece = whichever centre is nearest the scrub position.
    let nearest = 0;
    let best = Infinity;
    for (let i = 0; i < placed.length; i += 1) {
      const d = Math.abs(placed[i].centre - shown.current);
      if (d < best) {
        best = d;
        nearest = i;
      }
    }
    setFocus((prev) => (prev === nearest ? prev : nearest));
  }, [placed, viewportWidth]);

  const scrubTo = useCallback(
    (value: number, immediate = false) => {
      target.current = clamp(value);
      if (immediate || reduced) shown.current = target.current;
      if (raf.current === null) raf.current = requestAnimationFrame(tick);
    },
    [clamp, reduced, tick],
  );

  /* Keep the transform correct after resize / data change. */
  useEffect(() => {
    scrubTo(target.current, true);
  }, [scrubTo, placed, viewportWidth]);

  useEffect(() => {
    return () => {
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    };
  }, []);

  /* Wheel: vertical input becomes horizontal travel, but only while the deck
     still has room. At either end the event is left alone so the page scrolls. */
  useEffect(() => {
    const node = viewportRef.current;
    if (!node) return;

    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const next = target.current + delta;
      const atStart = target.current <= minOffset + 0.5 && delta < 0;
      const atEnd = target.current >= maxOffset - 0.5 && delta > 0;
      if (atStart || atEnd) return; // hand scrolling back to the page
      e.preventDefault();
      scrubTo(next);
    };

    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, [scrubTo, minOffset, maxOffset]);

  /* Drag / swipe.
     Deliberately NOT using setPointerCapture: while a pointer is captured the
     browser retargets the following `click` to the capturing element, which
     swallowed every card click and stopped Focus Mode from opening. Instead the
     drag listens on `window` while active, and a distance threshold decides
     whether the gesture was a drag or a click. */
  const DRAG_THRESHOLD = 6;

  const onPointerDown = (e: React.PointerEvent) => {
    dragStart.current = { x: e.clientX, offset: target.current };
    movedRef.current = false;
    setDragging(true);
  };

  useEffect(() => {
    if (!dragging) return;

    const onMove = (e: PointerEvent) => {
      const dx = e.clientX - dragStart.current.x;
      if (Math.abs(dx) > DRAG_THRESHOLD) movedRef.current = true;
      scrubTo(dragStart.current.offset - dx);
    };
    const onUp = () => setDragging(false);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [dragging, scrubTo]);

  /** A card click only counts if the pointer barely moved. */
  const handleCardClick = (i: number) => {
    if (movedRef.current) {
      movedRef.current = false;
      return;
    }
    onOpen(i);
  };

  /* Centre a specific piece — used by arrows, tabbing and the counter. */
  const centreOn = useCallback(
    (i: number) => {
      const p = placed[i];
      if (p) scrubTo(p.centre);
    },
    [placed, scrubTo],
  );

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      centreOn(Math.max(0, focus - 1));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      centreOn(Math.min(placed.length - 1, focus + 1));
    } else if (e.key === "Home") {
      e.preventDefault();
      centreOn(0);
    } else if (e.key === "End") {
      e.preventDefault();
      centreOn(placed.length - 1);
    } else if (e.key === "Enter" || e.key === " ") {
      // Arrow to a piece, then open it without having to tab onto the card.
      if (e.target === e.currentTarget) {
        e.preventDefault();
        onOpen(focus);
      }
    }
  };

  return (
    <div className="select-none">
      {/* Deck. overflow-hidden is what guarantees no card can ever travel out
          of this box and into the sticky category nav above it. */}
      <div
        ref={viewportRef}
        role="group"
        aria-roledescription="archive stack"
        aria-label="Archive stack — drag or scroll to browse, arrow keys to move, Enter to open"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        className={`arc-stack relative overflow-hidden w-full ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        style={{ height: deckHeight + 80 }}
      >
        <div
          ref={trackRef}
          className="absolute left-0 bottom-10 will-change-transform"
          style={{ transform: `translate3d(${viewportWidth / 2}px, 0, 0)` }}
        >
          {placed.map((p, i) => {
            const distance = i - focus;
            const near = Math.abs(distance);
            // The deck parts around the focused piece.
            const separation = reduced
              ? 0
              : distance === 0
                ? 0
                : Math.sign(distance) * Math.max(0, 26 - near * 6);
            const scale = reduced ? 1 : near === 0 ? 1.05 : near === 1 ? 1.01 : 1;
            const opacity = near === 0 ? 1 : near < 4 ? 0.94 : 0.8;

            return (
              <button
                key={p.item.id}
                type="button"
                onClick={() => handleCardClick(i)}
                onFocus={() => centreOn(i)}
                aria-label={`${p.item.title} — ${p.item.category}, ${i + 1} of ${placed.length}`}
                className={`arc-card absolute bottom-0 block ${
                  dragging ? "cursor-grabbing" : "cursor-pointer"
                }`}
                style={{
                  left: p.centre - p.width / 2 + separation,
                  width: p.width,
                  height: p.height,
                  zIndex: 100 - near,
                  transform: `translateY(${reduced ? 0 : p.rise}px) rotate(${
                    reduced ? 0 : p.tilt
                  }deg) scale(${scale})`,
                  opacity,
                }}
              >
                {p.item.kind === "video" ? (
                  <video
                    src={p.item.src}
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label={p.item.title}
                    className="w-full h-full object-contain block pointer-events-none"
                  />
                ) : (
                  <img
                    src={p.item.src}
                    alt={p.item.title}
                    width={p.item.width}
                    height={p.item.height}
                    /* Active piece and its neighbours load straight away; the
                       rest wait until they scroll into view. */
                    loading={near <= 3 ? "eager" : "lazy"}
                    decoding="async"
                    draggable={false}
                    className="w-full h-full object-contain block pointer-events-none"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Position indicator, tied to the focused piece. */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
          <span className="type-metadata text-[var(--color-accent)] tabular-nums">
            {String(focus + 1).padStart(2, "0")} / {String(placed.length).padStart(2, "0")}
          </span>
        </div>

        {/* Understated helper text. */}
        <div className="absolute bottom-0 left-0 hidden sm:flex items-center gap-2 type-metadata text-[var(--color-text-muted)]">
          <span aria-hidden="true">&#8592;</span>
          <span>drag / scroll to browse</span>
          <span aria-hidden="true">&#8594;</span>
        </div>
        <div className="absolute bottom-0 right-0 hidden lg:block type-metadata text-[var(--color-text-muted)] text-right">
          click to focus
        </div>
      </div>

      {/* Title of the focused piece, so the deck is readable without hovering. */}
      <p className="px-[var(--spacing-page-x)] lg:px-0 pt-4 type-label text-[var(--color-text-secondary)]">
        {placed[focus]?.item.title}
        <span className="text-[var(--color-text-muted)]">
          {" "}
          · {placed[focus]?.item.category.replace(/s$/, "")}
        </span>
      </p>
    </div>
  );
}
