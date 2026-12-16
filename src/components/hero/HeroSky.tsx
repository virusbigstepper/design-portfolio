/**
 * HeroSky
 *
 * Weather in the hero backdrop: four distant birds crossing by day, slow
 * drifting cloud and a scatter of faint stars by night. It sits between the
 * mountains photograph and the page content, so nothing here is ever on top
 * of the type or the work.
 *
 * Restraint is the point. Birds are ink at 22% and 11px wide; night cloud is
 * white at about 5%, stars at 18%. At that weight they read as distance, not
 * as decoration, and the grayscale mountains stay the subject.
 *
 * Cost: transform and opacity only, on fourteen tiny elements, and the state
 * that is not showing is display:none, so it is not merely invisible but not
 * animating at all. Everything is off under reduced motion.
 */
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

      {/* Night: wind pushing cloud across, with a few stars behind it */}
      <div className="sky-night">
        {[1, 2, 3].map((n) => (
          <span key={`c${n}`} className={`sky-cloud sky-cloud-${n}`} />
        ))}
        {[1, 2, 3, 4, 5, 6, 7].map((n) => (
          <span key={`s${n}`} className={`sky-star sky-star-${n}`} />
        ))}
      </div>
    </div>
  );
}
