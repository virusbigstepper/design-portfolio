/**
 * CdMark
 *
 * The virus signature's "playing" state: the same 36px footprint, drawn as a
 * compact disc instead of the scribble. Used only while a track is actually
 * playing, and it goes back to the virus the moment playback stops.
 *
 * Drawn rather than shipped as an image so it can turn: the hole is a real
 * mask (the page shows through it), the grooves are thin page-coloured rings,
 * and the sheen is two arcs opposite each other, which is what makes the
 * rotation legible at 36px. The disc carries the same 70% ink weight as the
 * virus PNG so swapping between them does not change how loud the corner is.
 *
 * `angle` freezes the disc at a given rotation for mockups and screenshots;
 * left undefined it spins via the .cd-spin class.
 */
export function CdMark({
  className = "",
  angle,
  ref,
}: {
  className?: string;
  angle?: number;
  ref?: React.Ref<SVGSVGElement>;
}) {
  return (
    <svg
      ref={ref}
      viewBox="0 0 100 100"
      aria-hidden="true"
      className={className}
      style={angle === undefined ? undefined : { transform: `rotate(${angle}deg)` }}
    >
      <defs>
        <mask id="cd-hole">
          <rect width="100" height="100" fill="#fff" />
          <circle cx="50" cy="50" r="10" fill="#000" />
        </mask>
      </defs>
      <g mask="url(#cd-hole)">
        {/* disc */}
        <circle cx="50" cy="50" r="49" fill="currentColor" />
        {/* grooves — page colour at low alpha so they read as sheen, not lines */}
        <circle cx="50" cy="50" r="39" fill="none" stroke="#f8f7f4" strokeOpacity="0.12" strokeWidth="2" />
        <circle cx="50" cy="50" r="29" fill="none" stroke="#f8f7f4" strokeOpacity="0.10" strokeWidth="2" />
        <circle cx="50" cy="50" r="20" fill="none" stroke="#f8f7f4" strokeOpacity="0.22" strokeWidth="3" />
        {/* sheen: a wide arc on one side, a thin one opposite */}
        <path
          className="cd-sheen"
          d="M50 3 A47 47 0 0 1 90 30 L72 43 A25 25 0 0 0 50 25 Z"
          fill="#f8f7f4"
          fillOpacity="0.34"
        />
        <path
          className="cd-sheen"
          d="M50 97 A47 47 0 0 1 10 70 L28 57 A25 25 0 0 0 50 75 Z"
          fill="#f8f7f4"
          fillOpacity="0.14"
        />
      </g>
    </svg>
  );
}
