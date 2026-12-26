"use client";

import type { CSSProperties } from "react";

/**
 * Birds (MOCK)
 *
 * The birds are the real ones from the reference clip: four frames cut out of
 * it, green keyed away, trimmed and packed into one sprite strip
 * (public/images/birds-flock.png). Nothing here is drawn.
 *
 * Each bird flies its own slow path across the white around the type: in from
 * the left of its patch, across, and out, with the opacity going with it so
 * the loop never shows a seam. The flap is the sprite strip on a slow cycle,
 * stepped rather than tweened, so it reads as wings rather than a morph.
 *
 * They sit at z-index 3, under the folder (4) and the type (6), and their
 * paths stay inside the white at both widths, so nothing crosses the headline,
 * the name or the folder. Pointer events are off, so the name and the full stop
 * keep their eggs. Off entirely under reduced motion.
 *
 * Position, size, travel and timing all live in DESK_CSS keyed by nth-child,
 * because the flock moves into a different part of the hero on a phone.
 */

/* MOCK: the pace is the reference clip's, not a number picked by eye.
   Measured off the plate (phase correlation between frames, 30fps, 1280px
   frame): the flock moves 8px right and 4px up per frame, so 0.19 of its own
   frame width a second, which is about 3.5 bird lengths a second. A bird here
   is 11-16px, so 3.5 bird lengths is 41-42px a second, and the same arithmetic
   against the bird's own path (0.19 of a 200px path) lands in the same place.
   The wingbeat is read off the plate at about two beats a second. */
const FLOCK = [
  { s: 13, d: 6.4, flap: 0.5, delay: -1 },
  { s: 11, d: 5.6, flap: 0.56, delay: -3.1 },
  { s: 16, d: 7.0, flap: 0.44, delay: -4.6 },
  { s: 12, d: 5.1, flap: 0.52, delay: -2.2 },
  { s: 15, d: 6.8, flap: 0.46, delay: -5.3 },
  { s: 11, d: 5.7, flap: 0.54, delay: -3.7 },
];

export function Birds() {
  return (
    <div className="dk-birds" aria-hidden="true">
      {FLOCK.map((b, i) => (
        <span
          key={i}
          className="b"
          style={
            {
              "--s": `${b.s}px`,
              "--d": `${b.d}s`,
              "--flap": `${b.flap}s`,
              "--delay": `${b.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
