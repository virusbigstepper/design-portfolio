/**
 * HeroSky
 *
 * Weather for the whole page: four distant birds crossing by day; by night a
 * field of stars, the odd falling streak and slow drifting cloud. It sits
 * behind every section, above the mountains photograph, so nothing here is
 * ever on top of the type or the work.
 *
 * Weight comes from the reference Nilesh sent: a sky you can actually see.
 * Stars run 1 to 3px between 22 and 52 percent, each on its own twinkle, with
 * two streaks crossing every so often. Birds are ink at 32 percent and 20px
 * wide at the largest, which reads in passing without becoming an ornament.
 *
 * Cost: transform and opacity only, on a fixed set of small elements, and the
 * state that is not showing is display:none, so it is not merely invisible but
 * not animating at all. Everything is off under reduced motion.
 */
type Star = {
  left: number;
  top: number;
  size: number;
  lo: number;
  hi: number;
  dur: number;
  delay: number;
};

const STARS: Star[] = [
  // Anchors: big enough to pulse visibly, kept to the open sky on the right
  // and the strip above the name so none of them lands in the type.
  { left: 82, top: 6, size: 3.5, lo: 0.14, hi: 0.8, dur: 11, delay: -2 },
  { left: 91, top: 24, size: 3, lo: 0.12, hi: 0.72, dur: 9.5, delay: -4 },
  { left: 88, top: 43, size: 3.5, lo: 0.16, hi: 0.78, dur: 12.5, delay: -3.5 },
  { left: 96, top: 9, size: 3, lo: 0.13, hi: 0.7, dur: 8.8, delay: -4.2 },
  { left: 79, top: 30, size: 3, lo: 0.12, hi: 0.66, dur: 7, delay: -1.5 },
  // Mid field, same open right side
  { left: 68, top: 12, size: 2, lo: 0.12, hi: 0.52, dur: 7.5, delay: -1 },
  { left: 74, top: 36, size: 2, lo: 0.11, hi: 0.46, dur: 10.5, delay: -6.5 },
  { left: 86, top: 18, size: 2, lo: 0.12, hi: 0.48, dur: 8.5, delay: -3 },
  { left: 93, top: 33, size: 2, lo: 0.12, hi: 0.5, dur: 6.8, delay: -0.5 },
  { left: 71, top: 25, size: 2, lo: 0.11, hi: 0.44, dur: 7.8, delay: -5 },
  { left: 90, top: 50, size: 2, lo: 0.11, hi: 0.46, dur: 12, delay: -8 },
  { left: 97, top: 41, size: 2, lo: 0.1, hi: 0.42, dur: 9.2, delay: -1.8 },
  // Small texture, spread wider but only ever a hairline dot
  { left: 6, top: 12, size: 1.5, lo: 0.1, hi: 0.34, dur: 9, delay: -4.5 },
  { left: 13, top: 31, size: 1.5, lo: 0.1, hi: 0.32, dur: 10.5, delay: -6.5 },
  { left: 19, top: 4, size: 1.5, lo: 0.09, hi: 0.3, dur: 11, delay: -2 },
  { left: 26, top: 44, size: 1.5, lo: 0.08, hi: 0.28, dur: 6.5, delay: -5.5 },
  { left: 31, top: 7, size: 1.5, lo: 0.1, hi: 0.32, dur: 8.5, delay: -3 },
  { left: 37, top: 27, size: 1.5, lo: 0.09, hi: 0.3, dur: 10.5, delay: -6.5 },
  { left: 42, top: 46, size: 1.5, lo: 0.08, hi: 0.26, dur: 7, delay: -1.5 },
  { left: 48, top: 5, size: 1.5, lo: 0.09, hi: 0.3, dur: 12, delay: -8 },
  { left: 53, top: 22, size: 1.5, lo: 0.09, hi: 0.28, dur: 9.5, delay: -4 },
  { left: 58, top: 8, size: 1.5, lo: 0.08, hi: 0.26, dur: 8, delay: -2.5 },
  { left: 62, top: 47, size: 1.5, lo: 0.08, hi: 0.26, dur: 6.8, delay: -0.5 },
  { left: 65, top: 3, size: 1.5, lo: 0.07, hi: 0.24, dur: 11.8, delay: -5.8 },
  { left: 10, top: 49, size: 1.5, lo: 0.07, hi: 0.22, dur: 8.2, delay: -6.8 },
  { left: 44, top: 39, size: 1.5, lo: 0.08, hi: 0.24, dur: 11.2, delay: -2.8 },
];

export function HeroSky() {
  return (
    <div className="hero-sky" aria-hidden="true">
      {/* Day: birds drifting across at different speeds and heights */}
      <div className="sky-day">
        {["bird-1", "bird-2", "bird-3", "bird-4"].map((cls) => (
          <svg key={cls} className={`bird ${cls}`} viewBox="0 0 12 6" aria-hidden="true">
            <path d="M0.6 4.4C2 2 4.2 2 6 3.8 7.8 2 10 2 11.4 4.4" />
          </svg>
        ))}
      </div>

      {/* Night: a field of stars, the odd streak, and wind pushing cloud across */}
      <div className="sky-night">
        {[1, 2, 3, 4].map((n) => (
          <span key={`c${n}`} className={`sky-cloud sky-cloud-${n}`} />
        ))}
        {STARS.map((s, i) => (
          <span
            key={`s${i}`}
            className="sky-star"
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
        <span className="sky-shoot sky-shoot-1" />
        <span className="sky-shoot sky-shoot-2" />
      </div>
    </div>
  );
}
