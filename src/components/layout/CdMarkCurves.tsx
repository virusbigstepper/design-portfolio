/**
 * CdMarkCurves
 *
 * The playing disc, drawn in his hand: one thick brush spiral with fat
 * rounded terminals, one thin counter-curl, and a hand-drawn ring whose
 * radius and weight wobble. Same 100x100 viewBox, same ink body and same
 * page-colour opacities as the geometric disc it replaced, so the corner
 * keeps the same weight.
 *
 * The disc BODY is a path rather than a <circle>, because the body is what
 * morphs: VirusMark swaps its `d` through src/data/cdMorph.ts on play and
 * back on pause, so the mark unspools into this disc. Left to itself
 * (bodyPath undefined) it draws the disc's own circle, rim r=49 with the
 * hub hole, which is exactly the morph's last frame.
 *
 * CURL-IN: the two bright strokes are revealed along their own centre-lines
 * by a dashed mask stroke, so each one draws itself from the hub outward
 * instead of fading. `curl` drives it: "in" on play, "out" on pause, null
 * while hidden. The ring and the disc body do not animate at all.
 */
/* The disc as a path: rim r=49 at 50,50, hub hole r=9.8, evenodd. This is
   frame 20 of the morph written out, so the resting disc and the landing
   frame are the same geometry. */
const DISC_PATH =
  "M50 1A49 49 0 1 1 49.99 1Z" +
  "M59.8 50A9.8 9.8 0 1 0 40.2 50A9.8 9.8 0 1 0 59.8 50Z";

export function CdMarkCurves({
  className = "",
  ref,
  bodyRef,
  bodyPath = DISC_PATH,
  curl = null,
}: {
  className?: string;
  ref?: React.Ref<SVGSVGElement>;
  bodyRef?: React.Ref<SVGPathElement>;
  bodyPath?: string;
  curl?: "in" | "out" | null;
}) {
  const curlClass = curl === "in" ? "cd-curling" : curl === "out" ? "cd-uncurling" : "";
  return (
    <svg ref={ref} viewBox="0 0 100 100" aria-hidden="true" className={`${className} ${curlClass}`}>
      <defs>
        <mask id="cdc-hole">
          <rect width="100" height="100" fill="#fff" />
          <circle cx="50" cy="50" r="10" fill="#000" />
        </mask>
        {/* the mask strokes are the centre-lines; dashing them draws the ribbon on */}
        <mask id="cdc-curl-a">
          <path className="cd-curl-a" d="M 44.3 17.5 L 49.1 17.7 L 53.8 18.6 L 58.2 20.3 L 62.1 22.5 L 65.6 25.3 L 68.5 28.5 L 70.8 32.0 L 72.5 35.7 L 73.5 39.5 L 74.0 43.4 L 73.8 47.1 L 73.0 50.6 L 71.8 53.8 L 70.1 56.7 L 68.1 59.1 L 65.8 61.2 L 63.3 62.7 L 60.7 63.8 L 58.1 64.4 L 55.6 64.5 L 53.2 64.2 L 51.0 63.6 L 49.0 62.6 L 47.9 61.8" pathLength="1" fill="none" stroke="#fff"
                strokeWidth="24" strokeLinecap="round" strokeDasharray="1 1" />
        </mask>
        <mask id="cdc-curl-b">
          <path className="cd-curl-b" d="M 73.6 61.0 L 71.8 63.8 L 69.7 66.4 L 67.3 68.6 L 64.7 70.5 L 61.9 72.0 L 58.9 73.2 L 55.8 74.0 L 52.7 74.3 L 49.5 74.3 L 46.5 73.8 L 43.5 73.0 L 40.7 71.8 L 38.1 70.3 L 35.7 68.4 L 33.6 66.3 L 32.4 64.8" pathLength="1" fill="none" stroke="#fff"
                strokeWidth="13" strokeLinecap="round" strokeDasharray="1 1" />
        </mask>
      </defs>
      {/* the body: the morph writes its d, so it sits OUTSIDE the hub mask
          (each frame carries its own hub hole, and a mask would punch one
          through the wordmark on the way in) */}
      <path ref={bodyRef} d={bodyPath} fill="currentColor" fillRule="evenodd" />
      <g mask="url(#cdc-hole)">
        {/* the hand-drawn ring is part of the DISC, not of the mark: it is
            hidden until the body has landed, so it never floats around the
            wordmark on the way in */}
        <path className="cd-ring" d="M 79.0 50.0 L 79.0 52.3 L 78.9 54.5 L 78.5 56.6 L 78.0 58.7 L 77.2 60.8 L 76.3 62.8 L 75.2 64.6 L 73.9 66.4 L 72.5 68.1 L 70.9 69.6 L 69.3 71.0 L 67.5 72.3 L 65.7 73.4 L 63.8 74.4 L 61.9 75.3 L 59.9 76.1 L 57.8 76.8 L 55.8 77.4 L 53.7 77.8 L 51.5 78.1 L 49.4 78.3 L 47.2 78.4 L 45.0 78.3 L 42.9 78.1 L 40.7 77.7 L 38.5 77.1 L 36.5 76.3 L 34.4 75.3 L 32.5 74.2 L 30.7 72.8 L 29.1 71.3 L 27.6 69.7 L 26.2 67.9 L 25.1 66.0 L 24.2 64.0 L 23.4 61.9 L 22.8 59.8 L 22.5 57.6 L 22.2 55.5 L 22.1 53.3 L 22.2 51.2 L 22.4 49.1 L 22.7 47.0 L 23.1 44.9 L 23.6 42.9 L 24.3 40.8 L 25.0 38.9 L 25.8 36.9 L 26.7 35.0 L 27.7 33.1 L 28.9 31.3 L 30.2 29.6 L 31.6 27.9 L 33.1 26.4 L 34.8 25.0 L 36.6 23.7 L 38.6 22.6 L 40.6 21.7 L 42.7 21.0 L 44.9 20.5 L 47.1 20.2 L 49.4 20.2 L 51.6 20.3 L 53.8 20.7 L 56.0 21.3 L 58.1 22.0 L 60.1 22.9 L 62.0 24.0 L 63.8 25.2 L 65.6 26.5 L 67.2 27.8 L 68.8 29.3 L 70.3 30.9 L 71.6 32.5 L 72.9 34.2 L 74.1 36.0 L 75.2 37.8 L 76.2 39.7 L 77.1 41.7 L 77.8 43.7 L 78.4 45.8 L 78.8 48.0 L 79.0 50.2 L 82.3 49.8 L 82.0 47.4 L 81.4 45.1 L 80.7 42.7 L 79.8 40.5 L 78.8 38.4 L 77.6 36.4 L 76.3 34.5 L 74.9 32.7 L 73.5 30.9 L 71.9 29.3 L 70.3 27.7 L 68.6 26.3 L 66.8 24.9 L 64.9 23.6 L 62.9 22.4 L 60.9 21.3 L 58.7 20.3 L 56.5 19.5 L 54.2 18.9 L 51.9 18.5 L 49.5 18.3 L 47.0 18.2 L 44.6 18.5 L 42.2 18.9 L 39.8 19.6 L 37.5 20.5 L 35.4 21.6 L 33.3 22.9 L 31.3 24.3 L 29.5 25.9 L 27.9 27.7 L 26.4 29.5 L 25.1 31.5 L 23.9 33.5 L 22.8 35.5 L 21.9 37.6 L 21.1 39.8 L 20.4 41.9 L 19.8 44.2 L 19.4 46.4 L 19.1 48.7 L 18.9 51.0 L 18.9 53.4 L 19.1 55.8 L 19.5 58.1 L 20.0 60.5 L 20.8 62.8 L 21.7 65.1 L 22.9 67.2 L 24.2 69.3 L 25.8 71.2 L 27.5 72.9 L 29.4 74.5 L 31.4 75.9 L 33.5 77.1 L 35.7 78.0 L 38.0 78.8 L 40.3 79.4 L 42.6 79.9 L 44.9 80.1 L 47.2 80.2 L 49.5 80.2 L 51.8 80.1 L 54.0 79.8 L 56.2 79.4 L 58.4 78.9 L 60.6 78.3 L 62.7 77.6 L 64.9 76.7 L 67.0 75.7 L 69.0 74.6 L 71.0 73.3 L 72.9 71.9 L 74.7 70.2 L 76.4 68.4 L 77.9 66.5 L 79.2 64.3 L 80.3 62.1 L 81.2 59.8 L 81.8 57.3 L 82.2 54.9 L 82.4 52.4 L 82.3 50.0Z" fill="#f8f7f4" fillOpacity="0.18" />
        <g className="cd-arc cd-arc-b" mask="url(#cdc-curl-b)">
          <path className="cd-sheen" d="M 71.7 60.0 L 71.2 60.9 L 70.6 61.7 L 70.0 62.5 L 69.4 63.3 L 68.7 64.1 L 68.0 64.8 L 67.3 65.5 L 66.6 66.1 L 65.8 66.8 L 65.0 67.4 L 64.2 67.9 L 63.4 68.4 L 62.5 68.9 L 61.7 69.4 L 60.8 69.8 L 59.9 70.1 L 59.0 70.5 L 58.1 70.8 L 57.2 71.0 L 56.3 71.2 L 55.3 71.4 L 54.4 71.6 L 53.5 71.7 L 52.5 71.7 L 51.6 71.8 L 50.7 71.7 L 49.8 71.7 L 48.8 71.6 L 47.9 71.5 L 47.0 71.3 L 46.1 71.1 L 45.2 70.9 L 44.3 70.6 L 43.5 70.3 L 42.6 70.0 L 41.8 69.6 L 41.0 69.2 L 40.2 68.8 L 39.4 68.3 L 38.7 67.8 L 37.9 67.3 L 37.2 66.7 L 36.5 66.2 L 35.9 65.5 L 35.2 64.9 L 34.6 64.2 L 34.0 63.5 L 30.7 66.1 L 31.3 66.9 L 32.0 67.8 L 32.7 68.6 L 33.4 69.4 L 34.2 70.1 L 35.0 70.9 L 35.9 71.6 L 36.8 72.2 L 37.7 72.8 L 38.6 73.4 L 39.6 74.0 L 40.6 74.5 L 41.6 74.9 L 42.7 75.4 L 43.8 75.7 L 44.8 76.1 L 46.0 76.3 L 47.1 76.5 L 48.2 76.7 L 49.3 76.9 L 50.5 76.9 L 51.6 76.9 L 52.8 76.9 L 54.0 76.8 L 55.1 76.7 L 56.3 76.5 L 57.4 76.3 L 58.5 76.0 L 59.7 75.7 L 60.8 75.3 L 61.9 74.8 L 62.9 74.3 L 64.0 73.8 L 65.0 73.2 L 66.0 72.6 L 67.0 71.9 L 67.9 71.2 L 68.9 70.4 L 69.7 69.6 L 70.6 68.8 L 71.4 67.9 L 72.2 67.0 L 72.9 66.1 L 73.6 65.1 L 74.2 64.1 L 74.9 63.0 L 75.4 62.0Z M 75.4 62.0 L 75.1 62.4 L 74.8 62.7 L 74.4 62.9 L 74.0 63.0 L 73.6 63.1 L 73.1 63.0 L 72.7 62.9 L 72.3 62.7 L 72.0 62.4 L 71.8 62.1 L 71.6 61.7 L 71.5 61.2 L 71.5 60.8 L 71.6 60.4 L 71.7 60.0Z M 34.0 63.5 L 34.3 63.9 L 34.4 64.3 L 34.5 64.7 L 34.4 65.2 L 34.3 65.6 L 34.1 66.0 L 33.8 66.3 L 33.5 66.6 L 33.1 66.8 L 32.7 66.9 L 32.2 66.9 L 31.8 66.8 L 31.4 66.6 L 31.0 66.4 L 30.7 66.1Z" fill="#f8f7f4" fillOpacity="0.16" />
        </g>
        <g className="cd-arc cd-arc-a" mask="url(#cdc-curl-a)">
          <path className="cd-sheen" d="M 44.4 22.7 L 45.9 23.0 L 47.2 23.1 L 48.4 23.3 L 49.7 23.6 L 50.9 23.9 L 52.2 24.3 L 53.3 24.7 L 54.5 25.2 L 55.6 25.7 L 56.6 26.3 L 57.7 27.0 L 58.6 27.6 L 59.6 28.3 L 60.5 29.1 L 61.3 29.9 L 62.1 30.7 L 62.8 31.5 L 63.5 32.4 L 64.1 33.3 L 64.7 34.2 L 65.2 35.1 L 65.6 36.0 L 66.1 37.0 L 66.4 37.9 L 66.7 38.9 L 67.0 39.8 L 67.1 40.8 L 67.3 41.7 L 67.4 42.6 L 67.4 43.6 L 67.4 44.5 L 67.4 45.4 L 67.3 46.2 L 67.2 47.1 L 67.0 47.9 L 66.8 48.7 L 66.5 49.5 L 66.2 50.2 L 65.9 51.0 L 65.6 51.7 L 65.2 52.3 L 64.8 52.9 L 64.4 53.5 L 63.9 54.1 L 63.4 54.6 L 63.0 55.1 L 62.5 55.6 L 62.0 56.0 L 61.4 56.4 L 60.9 56.7 L 60.4 57.0 L 59.9 57.3 L 59.3 57.5 L 58.8 57.8 L 58.3 57.9 L 57.8 58.1 L 57.2 58.2 L 56.7 58.3 L 56.2 58.3 L 55.8 58.4 L 55.3 58.4 L 54.8 58.4 L 54.4 58.3 L 53.9 58.3 L 53.5 58.2 L 53.1 58.1 L 52.7 58.0 L 52.4 57.9 L 52.0 57.8 L 51.7 57.7 L 51.1 57.6 L 44.7 66.0 L 45.3 66.7 L 46.1 67.4 L 46.9 68.0 L 47.8 68.5 L 48.8 69.0 L 49.8 69.5 L 50.9 69.8 L 52.0 70.1 L 53.1 70.4 L 54.2 70.5 L 55.4 70.7 L 56.6 70.7 L 57.8 70.7 L 59.0 70.6 L 60.2 70.4 L 61.4 70.1 L 62.6 69.8 L 63.9 69.4 L 65.1 68.9 L 66.2 68.4 L 67.4 67.8 L 68.5 67.1 L 69.7 66.3 L 70.7 65.5 L 71.8 64.6 L 72.8 63.6 L 73.7 62.6 L 74.6 61.5 L 75.5 60.4 L 76.3 59.2 L 77.0 57.9 L 77.7 56.6 L 78.3 55.3 L 78.9 53.9 L 79.3 52.4 L 79.7 50.9 L 80.0 49.4 L 80.3 47.9 L 80.4 46.3 L 80.5 44.8 L 80.5 43.2 L 80.4 41.6 L 80.2 39.9 L 79.9 38.3 L 79.6 36.7 L 79.1 35.1 L 78.6 33.5 L 77.9 32.0 L 77.2 30.4 L 76.4 28.9 L 75.5 27.4 L 74.6 26.0 L 73.5 24.6 L 72.4 23.3 L 71.2 22.0 L 69.9 20.7 L 68.5 19.6 L 67.1 18.5 L 65.6 17.4 L 64.0 16.5 L 62.4 15.6 L 60.7 14.8 L 59.0 14.1 L 57.3 13.5 L 55.4 12.9 L 53.6 12.5 L 51.7 12.2 L 49.8 12.0 L 47.9 11.9 L 45.9 11.9 L 44.1 12.3Z M 44.1 12.3 L 45.2 12.3 L 46.3 12.6 L 47.2 13.2 L 48.1 13.9 L 48.7 14.7 L 49.2 15.7 L 49.5 16.8 L 49.5 17.9 L 49.3 19.0 L 48.9 20.0 L 48.3 20.9 L 47.5 21.7 L 46.6 22.2 L 45.5 22.6 L 44.4 22.7Z M 51.1 57.6 L 51.9 58.4 L 52.5 59.3 L 52.9 60.3 L 53.1 61.4 L 53.1 62.5 L 52.9 63.5 L 52.4 64.5 L 51.7 65.4 L 50.9 66.1 L 50.0 66.7 L 48.9 67.0 L 47.8 67.1 L 46.7 66.9 L 45.7 66.6 L 44.7 66.0Z" fill="#f8f7f4" fillOpacity="0.34" />
        </g>
      </g>
    </svg>
  );
}
