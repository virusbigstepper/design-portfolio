/**
 * SkyScene
 *
 * Option B for the page backdrop: the night landscape from Nilesh's reference
 * built as code rather than dropped in as a GIF, so it stays sharp at 1440 and
 * at 390 and costs a few hundred bytes instead of five megabytes.
 *
 * Layers, back to front: the indigo-to-peach sky, the star field, a crescent
 * moon with its halo, drifting mist bands, and pine ridges at the horizon.
 * Only the ridges are anchored to the hero; the sky itself is fixed, so the
 * page has one continuous sky top to bottom.
 *
 * Rendered only when the page is asked for it (?bg=scene), so the monochrome
 * weather stays the default while both are compared.
 */
type Star = { left: number; top: number; size: number; lo: number; hi: number; dur: number; delay: number };

const STARS: Star[] = [
  { left: 8, top: 9, size: 2, lo: 0.2, hi: 0.85, dur: 6.5, delay: -1 },
  { left: 15, top: 22, size: 1.5, lo: 0.15, hi: 0.6, dur: 8.5, delay: -4 },
  { left: 21, top: 6, size: 2.5, lo: 0.25, hi: 0.95, dur: 9.5, delay: -2 },
  { left: 27, top: 17, size: 1.5, lo: 0.15, hi: 0.55, dur: 7, delay: -5.5 },
  { left: 33, top: 30, size: 2, lo: 0.2, hi: 0.8, dur: 10.5, delay: -3 },
  { left: 38, top: 11, size: 1.5, lo: 0.15, hi: 0.6, dur: 8, delay: -6.5 },
  { left: 44, top: 24, size: 2, lo: 0.2, hi: 0.75, dur: 7.5, delay: -1.5 },
  { left: 49, top: 4, size: 1.5, lo: 0.15, hi: 0.5, dur: 11, delay: -8 },
  { left: 54, top: 34, size: 2.5, lo: 0.25, hi: 0.9, dur: 9, delay: -4 },
  { left: 59, top: 14, size: 1.5, lo: 0.15, hi: 0.6, dur: 8.2, delay: -2.5 },
  { left: 63, top: 27, size: 2, lo: 0.2, hi: 0.8, dur: 6.8, delay: -0.5 },
  { left: 68, top: 8, size: 1.5, lo: 0.15, hi: 0.55, dur: 10, delay: -7 },
  { left: 72, top: 20, size: 2, lo: 0.2, hi: 0.7, dur: 8.8, delay: -3.5 },
  { left: 77, top: 33, size: 1.5, lo: 0.15, hi: 0.6, dur: 7.8, delay: -5 },
  { left: 82, top: 6, size: 2.5, lo: 0.25, hi: 0.95, dur: 9.2, delay: -1.8 },
  { left: 87, top: 18, size: 2, lo: 0.2, hi: 0.8, dur: 6.6, delay: -6 },
  { left: 91, top: 29, size: 1.5, lo: 0.15, hi: 0.55, dur: 11.5, delay: -2.2 },
  { left: 95, top: 12, size: 2, lo: 0.2, hi: 0.75, dur: 8.8, delay: -4.2 },
  { left: 4, top: 31, size: 1.5, lo: 0.12, hi: 0.45, dur: 10.2, delay: -7.5 },
  { left: 11, top: 41, size: 1.5, lo: 0.12, hi: 0.4, dur: 9.8, delay: -3.8 },
  { left: 29, top: 44, size: 1.5, lo: 0.12, hi: 0.42, dur: 7.2, delay: -0.8 },
  { left: 46, top: 40, size: 1.5, lo: 0.12, hi: 0.45, dur: 11.8, delay: -5.8 },
  { left: 66, top: 42, size: 1.5, lo: 0.12, hi: 0.4, dur: 8.4, delay: -6.8 },
  { left: 84, top: 44, size: 1.5, lo: 0.12, hi: 0.42, dur: 11.2, delay: -2.8 },
  { left: 18, top: 37, size: 1.5, lo: 0.1, hi: 0.35, dur: 9.4, delay: -1.2 },
  { left: 57, top: 47, size: 1.5, lo: 0.1, hi: 0.35, dur: 7.6, delay: -4.8 },
];

/* Pine ridge outlines. Each is one polyline across the width; the pines are
   separate triangles stacked on the ridge line so they read as trees at any
   size rather than as noise. */
/* The lit peak: the one warm shape in the scene, standing behind the ridges
   the way the reference's snow mountain stands behind its treelines. */
const PEAK =
  "M300,320 L640,104 L706,150 L772,96 L1080,320 Z";
const PEAK_LIT =
  "M640,104 L706,150 L772,96 L860,190 L706,178 Z";

const RIDGE_BACK =
  "M0,214 L96,182 L168,205 L262,150 L338,192 L430,132 L512,186 L604,160 L700,196 L790,142 L878,190 L968,166 L1064,200 L1150,158 L1244,194 L1332,172 L1440,206 L1440,320 L0,320 Z";
const RIDGE_FRONT =
  "M0,262 L84,236 L176,258 L268,214 L360,250 L452,226 L548,256 L640,232 L736,262 L828,236 L920,258 L1016,230 L1108,256 L1200,238 L1296,262 L1388,244 L1440,254 L1440,320 L0,320 Z";

const PINES: Array<[number, number, number]> = [
  [176, 256, 24], [268, 214, 28], [452, 226, 26], [548, 256, 22], [640, 232, 26],
  [828, 236, 24], [920, 258, 20], [1016, 230, 26], [1108, 256, 22], [1296, 262, 20],
];

export function SkyScene() {
  return (
    <div className="sky-scene" aria-hidden="true">
      <div className="scene-sky" />
      <div className="scene-stars">
        {STARS.map((s, i) => (
          <span
            key={i}
            className="scene-star"
            style={
              {
                left: `${s.left}%`,
                top: `${s.top}%`,
                width: `${s.size}px`,
                height: `${s.size}px`,
                "--lo": s.lo,
                "--hi": s.hi,
                animationDuration: `${s.dur}s`,
                animationDelay: `${s.delay}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
      <div className="scene-moon" />
      <div className="scene-clouds">
        <span className="scene-cloud scene-cloud-1" />
        <span className="scene-cloud scene-cloud-2" />
        <span className="scene-cloud scene-cloud-3" />
      </div>
      <div className="scene-mist">
        <span className="scene-haze scene-haze-1" />
        <span className="scene-haze scene-haze-2" />
        <span className="scene-haze scene-haze-3" />
      </div>
      <div className="scene-shoots">
        <span className="scene-shoot scene-shoot-1" />
        <span className="scene-shoot scene-shoot-2" />
      </div>
    </div>
  );
}

/** The terrain half: anchored to the bottom of the hero, not the viewport. */
export function SkySceneRidges() {
  return (
    <div className="scene-ridges" aria-hidden="true">
      <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="ridge ridge-peak">
        <path d={PEAK} className="peak-body" />
        <path d={PEAK_LIT} className="peak-lit" />
      </svg>
      <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="ridge ridge-back">
        <path d={RIDGE_BACK} />
      </svg>
      <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="ridge ridge-front">
        <path d={RIDGE_FRONT} />
        {PINES.map(([x, y, h], i) => (
          <path
            key={i}
            className="pine"
            d={`M${x - h * 0.3},${y} L${x},${y - h} L${x + h * 0.3},${y} Z`}
          />
        ))}
      </svg>
    </div>
  );
}
