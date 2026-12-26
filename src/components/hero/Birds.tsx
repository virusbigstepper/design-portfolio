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

const FLOCK = [
  { s: 13, d: 54, flap: 1.1, delay: -8 },
  { s: 11, d: 61, flap: 1.4, delay: -31 },
  { s: 16, d: 47, flap: 0.95, delay: -19 },
  { s: 12, d: 58, flap: 1.25, delay: -44 },
  { s: 15, d: 52, flap: 1.05, delay: -12 },
  { s: 11, d: 63, flap: 1.35, delay: -37 },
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
