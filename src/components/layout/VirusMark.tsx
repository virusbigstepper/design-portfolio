"use client";

import { useEffect, useRef, useState } from "react";
import { useAudio } from "@/components/audio/AudioProvider";
import { CdMarkCurves } from "@/components/layout/CdMarkCurves";
import { CD_MORPH_FRAMES, CD_MORPH_FRAME_MS } from "@/data/cdMorph";

/**
 * VirusMark
 *
 * Small persistent personal signature AND the site's single back-to-top
 * affordance. It is NOT the site's identity — "nilesh ranjan." remains
 * that. This is the quietest layer: a signature you notice on a second
 * visit, which also happens to always return you to the top of whatever
 * page you're on.
 *
 * Presentation: the transparent PNG sits directly on the page background. There
 * is deliberately NO circle, badge, border, background panel or container of any
 * kind — the button element carries only a hit area and no visual styling.
 *
 * PLAYING STATE: while a track is actually playing, the signature becomes the
 * hand-drawn disc, and it goes back to the virus the moment playback stops.
 * The change between the two is a morph, not a swap: the wordmark unspools
 * into a coil and the coil closes into the disc (src/data/cdMorph.ts, 21
 * frames at 17ms). Play runs the frames forward and lands on the disc; pause
 * runs the same frames backwards, so the disc unwinds into the mark instead of
 * cutting. Both layers live inside the same unchanged 44px button, so the
 * click target, the hover tilt, the "again?" hint and the back-to-top
 * behaviour are all untouched. The mark only READS the existing audio state;
 * nothing in the player or the audio provider changes.
 *
 * The two bright strokes of the disc arrive last: they curl in along their own
 * centre-lines once the body has nearly landed (frame 18 of 21), which is how
 * the disc gets its sheen without the strokes floating over the wordmark.
 *
 * The PNG keeps its own opacity and its .virus-mark hover tilt exactly as they
 * were, and the disc brightens on hover the same way. Under
 * prefers-reduced-motion nothing moves: no morph, no spin, no curl — the disc
 * is simply there, because the disc itself is the signal.
 *
 * Note: the circular "N" that appears bottom-left during `next dev` is the
 * Next.js development indicator, not part of this UI — this mark sits on the
 * opposite (right) side of the viewport, so the two are never near each
 * other. Nothing here targets, styles or hides that indicator, and no
 * application CSS references it.
 *
 * Behaviour (every route): click/tap scrolls smoothly to the top of the
 * CURRENT page. There is no cross-route "go home" behaviour anymore — this
 * is now purely the site's back-to-top control, replacing the separate
 * arrow that used to live in the footer.
 *
 * Accessibility: labelled "Back to top", describing the action. Reachable by
 * keyboard, and Enter/Space work natively since it is a real <button>, with
 * the site's existing focus-visible accent outline.
 *
 * Interaction: an 8deg tilt and 1.05 scale on hover/focus over --motion-fast
 * (existing, unchanged). On fine-pointer devices only, hovering also reveals
 * a tiny "again?" hint to the LEFT of the mark — a quiet, easter-egg-style
 * detail, not a tooltip component. Positioned left because the mark itself
 * now sits at the right edge of the viewport, so a right-side hint would
 * overflow. It never appears on touch, and never shifts layout (absolutely
 * positioned, reserves no space).
 *
 * Sits at z-40: above page content, deliberately below Focus Mode (z-100).
 */

const SWAP_EASE =
  "opacity 300ms cubic-bezier(0.16,1,0.3,1), transform 300ms cubic-bezier(0.16,1,0.3,1)";

/* The PNG clears faster than it comes back. The morph's first frame is the
   same wordmark at the same size, so a long fade would leave the flat mark
   ghosting over the unspooling one; 90ms gets it out of the way before the
   coil starts to read. On pause the mark reforms first and the PNG returns on
   the full 300ms. */
const SWAP_OUT =
  "opacity 90ms cubic-bezier(0.4,0,0.6,1), transform 90ms cubic-bezier(0.4,0,0.6,1)";

/* The handover the other way: by the time the reverse has landed, the disc
   layer is showing the same flat wordmark the PNG holds, so this cross-fade is
   between two identical shapes and 120ms is enough to make it invisible. */
const SWAP_IN =
  "opacity 120ms cubic-bezier(0.16,1,0.3,1), transform 120ms cubic-bezier(0.16,1,0.3,1)";

/* Hover on desktop speeds the disc up, as if a record were flicked, and it
   eases back down when the pointer leaves. The rotation is driven here rather
   than by a CSS animation so the speed can ramp smoothly; swapping a CSS
   animation-duration would jump. Numbers: 112.5 deg/s is the shipped idle
   speed (3.2s a turn), 480 deg/s is the hover speed (0.75s a turn), tau 0.18s
   on the way up (about 95% of the way in 0.55s) and 0.45s on the way down
   (about 1.3s to settle), which makes it quick to answer a hover and slow to
   give it back. The spin starts only once the morph has landed, so the
   wordmark never turns while it is unspooling. */
const BASE_DEG_PER_S = 112.5;
const FAST_DEG_PER_S = 480;
const TAU_UP = 0.18;
const TAU_DOWN = 0.45;

/* Morph: the last frame is the disc itself. Frame 22 of 24 is where the body
   has nearly landed and the disc's ring and two sheen strokes arrive. */
const LAST_FRAME = CD_MORPH_FRAMES.length - 1;
const STROKE_FRAME = 22;

/* Hover is a fine-pointer idea only. Guarding the handler keeps a stray
   mouseenter from a touch tap from speeding the disc up on a phone. */
const finePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export function VirusMark({
  inline = false,
  hint = "again?",
}: {
  /* MOCK: inline puts the same mark in the navbar instead of the corner. */
  inline?: boolean;
  hint?: string;
} = {}) {
  const { playing } = useAudio();
  const spinRef = useRef({ angle: 0, speed: BASE_DEG_PER_S, hovered: false });
  const discRef = useRef<SVGSVGElement | null>(null);
  const bodyRef = useRef<SVGPathElement | null>(null);
  const morphRef = useRef({ frame: 0, unwindFrom: 0 });
  const landedRef = useRef(false);
  const [curl, setCurl] = useState<"in" | "out" | null>(null);
  /* The disc layer stays on screen until the reverse morph has landed on the
     wordmark, then hands over to the PNG in 120ms. Fading it out on pause
     instead hid the uncurl behind a cross-dissolve, which is what made
     stopping look wrong. */
  const [discOn, setDiscOn] = useState(false);

  /* Rotation loop: only while a track plays, only after the morph has landed,
     and never under reduced motion — there the disc stays still, because the
     disc itself is the signal. */
  useEffect(() => {
    if (!playing) return;
    const el = discRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let last = performance.now();
    const st = spinRef.current;
    const tick = (now: number) => {
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      if (landedRef.current) {
        const target = st.hovered ? FAST_DEG_PER_S : BASE_DEG_PER_S;
        const tau = target > st.speed ? TAU_UP : TAU_DOWN;
        st.speed += (target - st.speed) * (1 - Math.exp(-dt / tau));
        st.angle += st.speed * dt;
        el.style.transform = `rotate(${st.angle}deg)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  /* The morph itself, driven by the real play state. Forward on play to the
     disc, backwards on pause to the wordmark. On the way out the rotation is
     unwound frame by frame to 0deg, so the disc never snaps from a spun angle
     back to the unturned frames. */
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const m = morphRef.current;

    if (reduced) {
      m.frame = playing ? LAST_FRAME : 0;
      landedRef.current = playing;
      bodyRef.current?.setAttribute("d", CD_MORPH_FRAMES[m.frame]);
      setCurl(playing ? "in" : null);
      setDiscOn(playing);
      if (discRef.current) discRef.current.style.transform = "rotate(0deg)";
      return;
    }

    if (playing) setDiscOn(true);
    if (!playing) {
      m.unwindFrom = spinRef.current.angle;
      /* the strokes leave first, retracting along their own centre-lines over
         the same 180ms they took to arrive, and the body uncurls behind them */
      setCurl(m.frame >= STROKE_FRAME ? "out" : null);
    }
    const dir = playing ? 1 : -1;

    const apply = (frame: number) => {
      m.frame = frame;
      bodyRef.current?.setAttribute("d", CD_MORPH_FRAMES[frame]);
      if (dir > 0) setCurl(frame >= STROKE_FRAME ? "in" : null);
      if (dir < 0 && discRef.current) {
        discRef.current.style.transform = `rotate(${(m.unwindFrom * frame) / LAST_FRAME}deg)`;
      }
    };

    /* Frames advance off the clock, not off a callback count: requestAnimation
       Frame plus an elapsed-time step keeps the 400ms on a 60Hz display even
       when a tick is late, where setInterval drifts and stretches the morph. */
    const from = m.frame;
    const end = dir > 0 ? LAST_FRAME : 0;
    let shown = from;
    let carry = 0;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      carry += now - last;
      last = now;
      /* One frame per animation frame at most: a late tick is caught up on the
         next one instead of skipping the in-between it would have shown. */
      if (carry >= CD_MORPH_FRAME_MS && shown !== end) {
        carry -= CD_MORPH_FRAME_MS;
        shown += dir;
        apply(shown);
      }
      if (shown === end) {
        landedRef.current = dir > 0;
        if (dir < 0) {
          spinRef.current.angle = 0;
          setCurl(null);
          setDiscOn(false);
        }
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      onMouseEnter={() => { if (finePointer()) spinRef.current.hovered = true; }}
      onMouseLeave={() => { spinRef.current.hovered = false; }}
      className={
        (inline
          ? "group nav-mark relative z-10 flex items-center justify-center w-10 h-10 "
          : "group fixed bottom-6 lg:bottom-8 right-[var(--spacing-page-x)] lg:right-[var(--spacing-page-x-lg)] z-40 flex items-center justify-center w-11 h-11 ") +
        "focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-4 focus-visible:rounded-full"
      }
    >
      {/*
        Transparent PNG, original geometry preserved — not redrawn, not distorted,
        no card, no added text. Sized to sit inside the existing 44px touch
        target rather than dominating it.
      */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{
          opacity: discOn ? 0 : 1,
          transform: discOn ? "scale(0.88) rotate(-10deg)" : "scale(1) rotate(0deg)",
          transition: discOn ? SWAP_OUT : SWAP_IN,
        }}
      >
        <img
          src="/images/personal/virus.png"
          alt=""
          width={1532}
          height={857}
          draggable={false}
          className="virus-mark w-9 h-auto select-none opacity-70 group-hover:opacity-100"
        />
      </span>

      {/* Playing state: the same footprint as a disc, turned by the loop above.
          Its body is the morph's current frame; frame 0 is the mark itself, so
          the layer is never empty. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{
          opacity: discOn ? 1 : 0,
          transform: discOn ? "scale(1)" : "scale(0.88)",
          transition: discOn ? SWAP_EASE : SWAP_IN,
        }}
      >
        <CdMarkCurves
          ref={discRef}
          bodyRef={bodyRef}
          bodyPath={CD_MORPH_FRAMES[0]}
          curl={curl}
          className="cd-mark cd-blue w-[34px] h-[34px] text-[var(--color-text-primary)] opacity-70 group-hover:opacity-100"
        />
      </span>

      {/* "again?" — desktop/fine-pointer hover only, positioned to the LEFT
          of the mark since the mark itself now sits at the right viewport
          edge. The reveal rule lives in globals.css inside an @media
          (hover: hover) and (pointer: fine) block, the same gating pattern
          already used for .wordmark-trigger — so this never appears from a
          touch tap, only from an intentional mouse hover (or keyboard
          focus). Absolutely positioned so it never affects layout and
          reserves no space. */}
      <span aria-hidden="true" className="virus-hint type-metadata text-[var(--color-text-muted)]">
        {hint}
      </span>
    </button>
  );
}
