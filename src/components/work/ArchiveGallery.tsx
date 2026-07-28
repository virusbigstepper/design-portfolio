"use client";

import { useState } from "react";
import { Lightbox } from "@/components/motion/Lightbox";
import type { Artwork } from "@/data/archive";

/**
 * ArchiveGallery
 *
 * The Visual Archive composition. Layout is unchanged from the approved
 * design — justified bands where each artwork's flex-grow equals its native
 * aspect ratio, so heights match within a band and nothing is cropped.
 *
 * Interaction added:
 * - each artwork is an individually focusable button
 * - hover/focus scales it to 1.025 over --motion-medium (240ms) and lifts it
 *   above its neighbours via z-index
 * - non-hovered siblings drop to 0.72 opacity so the hovered piece comes
 *   forward (driven by .art-grid:hover .art-item:not(:hover))
 * - no text overlay is ever placed on the artwork
 * - click opens the lightbox at that artwork
 *
 * `bands` groups the artworks for the composition; the lightbox navigates the
 * flat list so prev/next crosses band boundaries naturally.
 */
export function ArchiveGallery({
  bands,
  className = "",
}: {
  bands: Artwork[][];
  className?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const flat = bands.flat();

  /* Running offset gives each artwork its position in the flat list. Deriving
     it positionally (rather than searching by src) is O(n) and stays correct if
     the same file ever appears twice. */
  const bandOffsets: number[] = [];
  bands.reduce((offset, band) => {
    bandOffsets.push(offset);
    return offset + band.length;
  }, 0);

  return (
    <>
      <div className={`art-grid flex flex-col gap-2 lg:gap-2.5 w-full ${className}`}>
        {bands.map((band, bandIndex) => (
          <div
            key={bandIndex}
            className="flex flex-wrap md:flex-nowrap gap-2 lg:gap-2.5 w-full"
          >
            {band.map((art, itemIndex) => {
              const flatIndex = bandOffsets[bandIndex] + itemIndex;
              return (
                <button
                  key={`${art.src}-${flatIndex}`}
                  type="button"
                  onClick={() => setOpenIndex(flatIndex)}
                  aria-label={`View ${art.title} — ${art.type}`}
                  className="art-item relative overflow-hidden min-w-[calc(50%-0.25rem)] md:min-w-0 cursor-pointer"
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
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          items={flat}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </>
  );
}
