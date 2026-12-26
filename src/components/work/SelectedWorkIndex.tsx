"use client";

import { useCallback, useRef } from "react";
import { Placeholder } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/motion/Reveal";
import { carouselSlides, featuredArchive } from "@/data/archive";
import type { PreviewKind, SelectedWorkEntry } from "@/data/selectedWork";
import { SiteLink } from "@/components/ui/SiteLink";

/**
 * SelectedWorkIndex
 *
 * The curated editorial index. Each entry is ONE large horizontal composition,
 * not a card: no border, no rounded container, no background, no shadow. The
 * only structural lines are the existing grid rules between rows.
 *
 * Alternating rhythm on desktop (12-column grid):
 *   odd  rows (01, 03) — text in columns 1-4, visual in 6-12
 *   even rows (02, 04) — visual in columns 1-7, text in 9-12
 * The visual's proportion also changes per entry (landscape, square, a row of
 * carousel covers, an archive mosaic), so no two rows read the same.
 *
 * On tablet the alternation collapses to a consistent text/visual split; on
 * mobile everything stacks in reading order with the visual full width.
 *
 * Interaction: the whole composition is a single link, so hover, focus and
 * click all apply to the same target. Pointer position nudges the visual by at
 * most 8px via CSS custom properties — the preview stays on the grid.
 */

const MAX_FOLLOW_PX = 8;

/** Preview renderers. None of these fabricate artwork. */
function Preview({
  kind,
  label,
}: {
  kind: PreviewKind;
  label: string;
}) {
  switch (kind) {
    case "carousels":
      // Real carousel covers, native 4:5, never cropped.
      return (
        <div className="grid grid-cols-3 gap-2 lg:gap-2.5 w-full">
          {carouselSlides.slice(0, 3).map((slide) => (
            <div key={slide.src} className="art-plate overflow-hidden aspect-[4/5]">
              <img
                src={slide.src}
                alt={slide.alt}
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      );

    case "archive": {
      // Mosaic from the existing archive: one square anchor + two portraits,
      // each box carrying its own native ratio so nothing is cropped.
      const picks = [featuredArchive[0], featuredArchive[1], featuredArchive[2]];
      return (
        <div className="flex gap-2 lg:gap-2.5 w-full items-stretch">
          {picks.map((art) => (
            <div
              key={art.src}
              className="art-plate overflow-hidden"
              style={{
                flexGrow: art.ratio,
                flexShrink: 1,
                flexBasis: 0,
                aspectRatio: art.ratio,
              }}
            >
              <img
                src={art.src}
                alt={art.alt}
                className="w-full h-full object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      );
    }

    case "brandbook":
      // The identity book's own pages: cover, mark, primary colour. Same three
      // the homepage shows, so the book reads the same in both places.
      return (
        <div className="grid grid-cols-3 gap-2 lg:gap-2.5 w-full">
          {["cover", "mark", "colour-primary"].map((page) => (
            <div key={page} className="art-plate overflow-hidden">
              <img
                src={`/images/gravity-brand-book/${page}.png`}
                alt={`Gravity brand book — ${page}`}
                className="w-full h-auto"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      );

    case "placeholder-square":
      return <Placeholder label={label} aspectRatio="1/1" className="w-full" />;

    case "placeholder-landscape":
    default:
      return <Placeholder label={label} aspectRatio="16/9" className="w-full" />;
  }
}

/** Text block: number, title, discipline · year, description, view indicator. */
function EntryText({ entry }: { entry: SelectedWorkEntry }) {
  return (
    <div className="flex flex-col gap-3">
      <span className="type-index text-[var(--color-accent)] sw-number">
        {entry.number}
      </span>

      <h3 className="type-project-title text-[var(--color-text-primary)] whitespace-pre-line sw-title">
        {entry.title}
      </h3>

      {/* Metadata stays small and understated. */}
      <p className="type-label text-[var(--color-text-secondary)]">
        {entry.discipline} · {entry.year}
      </p>

      <p className="type-body-sm text-[var(--color-text-secondary)] max-w-[320px] mt-1">
        {entry.description}
      </p>

      {/* Supplementary only — the row is a link regardless, so no information
          is hover-dependent. */}
      <span
        className="sw-view flex items-center gap-2 type-label text-[var(--color-accent)] mt-1"
        aria-hidden="true"
      >
        view project
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path
            d="M2 6h7M6.5 3.5L9 6l-2.5 2.5"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
    </div>
  );
}

function EntryRow({ entry, index }: { entry: SelectedWorkEntry; index: number }) {
  const visualRef = useRef<HTMLDivElement>(null);
  const frame = useRef<number | null>(null);
  // Odd-numbered entries (01, 03) put text first; even ones lead with the visual.
  const textFirst = index % 2 === 0;

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    const node = visualRef.current;
    if (!node) return;
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    // -1..1 from the centre of the row, then clamped to MAX_FOLLOW_PX.
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;

    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      node.style.setProperty("--sw-x", `${(nx * MAX_FOLLOW_PX).toFixed(2)}px`);
      node.style.setProperty("--sw-y", `${(ny * MAX_FOLLOW_PX * 0.5).toFixed(2)}px`);
    });
  }, []);

  const resetFollow = useCallback(() => {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    const node = visualRef.current;
    if (!node) return;
    node.style.setProperty("--sw-x", "0px");
    node.style.setProperty("--sw-y", "0px");
  }, []);

  return (
    <Reveal className="grid-row-line">
      <SiteLink
        href={entry.route}
        aria-label={`${entry.title.replace("\n", " ")} — ${entry.discipline}, ${entry.year}`}
        onPointerMove={onPointerMove}
        onPointerLeave={resetFollow}
        onBlur={resetFollow}
        className="group block px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-12 lg:py-20 cursor-pointer"
      >
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-12 lg:gap-8 items-center">
          {/* Text — order flips on desktop only, so mobile always reads
              number, title, metadata, visual, description in document order. */}
          <div
            className={
              textFirst
                ? "lg:col-span-4 lg:col-start-1"
                : "lg:col-span-4 lg:col-start-9 md:order-2"
            }
          >
            <EntryText entry={entry} />
          </div>

          {/* Visual */}
          <div
            ref={visualRef}
            className={`sw-visual ${
              textFirst
                ? "lg:col-span-7 lg:col-start-6"
                : "lg:col-span-7 lg:col-start-1 lg:row-start-1 md:order-1"
            }`}
          >
            <Preview kind={entry.preview} label={entry.previewLabel} />
          </div>
        </div>
      </SiteLink>
    </Reveal>
  );
}

export function SelectedWorkIndex({ entries }: { entries: SelectedWorkEntry[] }) {
  return (
    <section aria-label="Selected work index">
      {entries.map((entry, i) => (
        <EntryRow key={entry.number} entry={entry} index={i} />
      ))}
    </section>
  );
}
