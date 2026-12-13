"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useAudio } from "@/components/audio/AudioProvider";

/**
 * Wordmark
 *
 * "nilesh ranjan." — the primary visual identity of the portfolio.
 *
 * Display rules:
 * - lowercase
 * - Space Grotesk 500, upright (the ONLY place the display face is used)
 * - extremely large — spans ~75-85% of viewport width on desktop
 * - left-aligned
 * - tight tracking (-0.05em)
 * - plain text, no highlight box; the period keeps its own span so the
 *   fullstop egg still owns it
 *
 * Glyph integrity: all size/leading/tracking still lives in `.type-display`,
 * whose line-height is tuned to Space Grotesk's real vertical metrics so the
 * descender of the "j" in "ranjan" renders in full.
 *
 * ---------------------------------------------------------------------------
 * PHOTO REVEAL (easter egg)
 *
 * The name is the control — there is no button wrapper and no added chrome.
 * Clicking, or pressing Enter/Space while it has focus, reveals the photograph
 * laid ON TOP of the typography, like a physical print dropped onto the page.
 *
 *   background grid -> name typography -> photograph
 *
 * The overlap is deliberately partial: the photo clips the tail of "ranjan."
 * by about a quarter of its width and no more, so the name stays dominant.
 *
 * The photo is absolutely positioned and always mounted at opacity 0, so it
 * never reserves space and revealing or closing it cannot shift the layout.
 *
 * Closes on: clicking the name again, clicking anywhere outside, or Escape.
 * ---------------------------------------------------------------------------
 *
 * ---------------------------------------------------------------------------
 * HIDDEN PERIOD EASTER EGG
 *
 * The final "." is isolated into its own span purely so it can be (a) tinted
 * with the existing accent blue and (b) targeted precisely by hover — no
 * other layout change results from this. It stays in normal document flow
 * at all times; it is only ever made transparent (`opacity: 0`), never
 * removed, resized, or repositioned.
 *
 * Hovering directly over it with a mouse for ~2.5s spawns ONE temporary
 * `position: fixed` span, measured from the real period's exact viewport
 * coordinates via getBoundingClientRect() (Option A — raw viewport
 * coordinates throughout, never mixed with a relative container's). That
 * temporary span falls toward the bottom of the actual one-viewport-tall
 * hero section (not just this Wordmark row), bounces once, settles, and a
 * small message + a "play something →" action appear beside it. Clicking
 * that action calls the EXISTING shared AudioProvider's `toggle()` — the
 * same function the header/footer play buttons already call — so it starts
 * or resumes the current shuffled track through the one shared <audio>
 * element; it never creates a second audio instance or any separate music
 * state. If the visitor doesn't click, everything fades back to idle after
 * ~5s on its own.
 *
 * Desktop + fine pointer only, and disabled entirely under
 * prefers-reduced-motion — checked once on mount, the same pattern used by
 * CursorTarget/DesktopFolder/ArchiveStack elsewhere in this codebase.
 * ---------------------------------------------------------------------------
 */

const PHOTO_SRC = "/images/personal/nilesh-photo.JPG";
/* Back-face pick — one item fills the whole back, chosen at random on every
   flip to the back. `t` feeds the "i love ..." caption under the card. */
const FAV_CLIPS: { v?: string; img?: string; t: string }[] = [
  { v: "/images/personal/anime-fav-1.mp4", t: "cowboy bebop" },
  { v: "/images/personal/anime-fav-2.mp4", t: "hajime no ippo" },
  { v: "/images/personal/anime-fav-3.mp4", t: "slam dunk" },
  { v: "/images/personal/anime-fav-4.mp4", t: "initial d" },
  { v: "/images/personal/anime-fav-5.mp4", t: "monster" },
  { v: "/images/personal/anime-fav-6.mp4", t: "evangelion" },
  { img: "/images/personal/fav-barca.jpg", t: "barca" },
  { img: "/images/personal/fav-united.jpg", t: "united" },
  { img: "/images/personal/fav-berserk.jpg", t: "berserk" },
  { img: "/images/personal/fav-ghost.jpg", t: "ghost of tsushima" },
  { img: "/images/personal/fav-vagabond.jpg", t: "vagabond" },
  { img: "/images/personal/fav-kanye.jpg", t: "kanye west" },
];

/* Easter-egg timing, all local to this one interaction. */
const HOVER_TRIGGER_MS = 2500;
const FALL_DURATION_MS = 950;
const BEAT_AFTER_FALL_MS = 350;
const MESSAGE_IN_MS = 220;
const MESSAGE_OUT_MS = 200;
const TEMP_PERIOD_FADE_MS = 180;
const AUTO_RESET_MS = 5000; // no interaction -> fade back to idle on its own
const AFTER_PLAY_CLICK_MS = 500; // brief acknowledgement beat before fading
const BOTTOM_PADDING_PX = 40; // desired resting distance above the hero's bottom edge

export function Wordmark() {
  const [open, setOpen] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [loadBack, setLoadBack] = useState(false);
  const [clipIdx, setClipIdx] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  const toggle = useCallback(() => setOpen((v) => !v), []);

  /* Closing the photo always returns it to its front face. */
  useEffect(() => {
    if (!open) setFlipped(false);
  }, [open]);

  const flipPhoto = useCallback(() => {
    setLoadBack(true); // back-face clips start loading on first flip only
    setFlipped((v) => {
      if (!v) setClipIdx(Math.floor(Math.random() * FAV_CLIPS.length));
      return !v;
    });
  }, []);
  const close = useCallback(() => setOpen(false), []);

  /* Escape closes. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  /* Clicking outside the wordmark closes. Pointerdown so it also covers taps. */
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, close]);

  /* ------------------------------------------------------------------ */
  /* Hidden period easter egg                                           */
  /* ------------------------------------------------------------------ */

  const periodRef = useRef<HTMLSpanElement>(null);
  const [eggEnabled, setEggEnabled] = useState(false);
  /** idle -> the real period is visible and interaction is possible.
   *  running -> real period is hidden; the temporary layer owns the visual
   *  until reset. Only "idle" accepts a new hover trigger. */
  const [eggPhase, setEggPhase] = useState<"idle" | "running">("idle");
  const [eggBox, setEggBox] = useState<{ left: number; top: number; width: number; height: number } | null>(null);
  const [fallDistance, setFallDistance] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  const [messageSide, setMessageSide] = useState<"right" | "left">("right");
  const [restoring, setRestoring] = useState(false);

  const { playing, toggle: togglePlayback } = useAudio();

  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sequenceTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const autoResetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mountedRef = useRef(true);

  /* Capability check, once — same pattern as CursorTarget/DesktopFolder. */
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEggEnabled(finePointer && !reduced);
  }, []);

  const clearHoverTimer = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  const clearSequenceTimers = useCallback(() => {
    sequenceTimersRef.current.forEach((id) => clearTimeout(id));
    sequenceTimersRef.current = [];
  }, []);

  const clearAutoResetTimer = useCallback(() => {
    if (autoResetTimerRef.current !== null) {
      clearTimeout(autoResetTimerRef.current);
      autoResetTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      clearHoverTimer();
      clearSequenceTimers();
      clearAutoResetTimer();
    };
  }, [clearHoverTimer, clearSequenceTimers, clearAutoResetTimer]);

  /** Shared final leg: fade the message out, fade the temporary period out
   *  while the real one fades back in, then return to idle. Used both by
   *  the ~5s no-interaction timeout and by the explicit "play something"
   *  click (after its own short acknowledgement beat). */
  const beginReset = useCallback(() => {
    clearAutoResetTimer();
    setShowMessage(false);

    const t = setTimeout(() => {
      if (!mountedRef.current) return;
      setRestoring(true); // fades the temp period out while the real one fades in

      const t2 = setTimeout(() => {
        if (!mountedRef.current) return;
        setEggPhase("idle");
        setEggBox(null);
        setRestoring(false);
      }, TEMP_PERIOD_FADE_MS);
      sequenceTimersRef.current.push(t2);
    }, MESSAGE_OUT_MS);
    sequenceTimersRef.current.push(t);
  }, [clearAutoResetTimer]);

  /** Runs the whole fall -> bounce -> beat -> message -> reset sequence.
   *  Geometry is measured exactly once, right here, not on every frame.
   *
   *  Coordinate system: `position: fixed` + raw viewport coordinates from
   *  getBoundingClientRect() (Option A). This component only owns the thin
   *  Wordmark row, not the full one-viewport-tall hero the period should
   *  fall inside of — that boundary is the ancestor hero section rendered by
   *  the page (`.min-h-[100dvh]`, unmodified here, only read from). Viewport
   *  coordinates avoid ever mixing two different relative coordinate spaces. */
  const runEasterEgg = useCallback(() => {
    const periodEl = periodRef.current;
    if (!periodEl) return;

    const heroEl = periodEl.closest<HTMLElement>(".min-h-\\[100dvh\\]") ?? rootRef.current;
    if (!heroEl) return;

    const periodRect = periodEl.getBoundingClientRect();
    const heroRect = heroEl.getBoundingClientRect();

    const left = periodRect.left;
    const top = periodRect.top;
    const width = periodRect.width;
    const height = periodRect.height;

    const periodBottom = top + height;
    const heroBottom = heroRect.bottom;
    const distance = Math.max(0, heroBottom - periodBottom - BOTTOM_PADDING_PX);

    // Prefer the right side for the message; fall back to the left only if
    // there truly isn't room before the viewport edge.
    const spaceOnRight = window.innerWidth - periodRect.right;
    const side: "right" | "left" = spaceOnRight > 140 ? "right" : "left";

    setEggBox({ left, top, width, height });
    setFallDistance(distance);
    setMessageSide(side);
    setEggPhase("running");

    const t1 = setTimeout(() => {
      if (!mountedRef.current) return;
      setShowMessage(true);

      // No interaction within ~5s -> fade back to idle on its own. A click
      // on "play something" cancels this and runs its own shorter beat
      // instead (see handlePlayClick).
      autoResetTimerRef.current = setTimeout(() => {
        autoResetTimerRef.current = null;
        beginReset();
      }, AUTO_RESET_MS);
    }, FALL_DURATION_MS + BEAT_AFTER_FALL_MS);
    sequenceTimersRef.current.push(t1);
  }, [beginReset]);

  const onPeriodPointerEnter = useCallback(() => {
    if (!eggEnabled || eggPhase !== "idle") return;
    clearHoverTimer();
    hoverTimerRef.current = setTimeout(() => {
      hoverTimerRef.current = null;
      runEasterEgg();
    }, HOVER_TRIGGER_MS);
  }, [eggEnabled, eggPhase, clearHoverTimer, runEasterEgg]);

  const onPeriodPointerLeave = useCallback(() => {
    // Once running, leaving the period must not interrupt the sequence —
    // only the pending hover timer (pre-trigger) is cancellable.
    clearHoverTimer();
  }, [clearHoverTimer]);

  /** "play something" — calls the EXISTING shared AudioProvider action,
   *  the same `toggle()` the header/footer play buttons already use. Only
   *  starts/resumes; never restarts or changes the track if already
   *  playing, and never touches volume, shuffle, or history. */
  const handlePlayClick = useCallback(() => {
    if (!playing) {
      togglePlayback();
    }
    const t = setTimeout(() => {
      if (!mountedRef.current) return;
      beginReset();
    }, AFTER_PLAY_CLICK_MS);
    sequenceTimersRef.current.push(t);
  }, [playing, togglePlayback, beginReset]);

  /* Drives the actual fall + one bounce via the Web Animations API once the
     temporary period is in the DOM at its measured starting position. Runs
     only when a new fall begins — not a continuous/looping animation. */
  const fallingPeriodRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (eggPhase !== "running" || !eggBox) return;
    const el = fallingPeriodRef.current;
    if (!el) return;

    const rotate = Math.min(6, 4 + Math.random() * 2); // ~4-6deg, subtle
    const bounceUp = -12; // 12px above the resting floor, within the 10-14px range

    const animation = el.animate(
      [
        { transform: "translateY(0px) rotate(0deg)", offset: 0 },
        { transform: `translateY(${fallDistance}px) rotate(${rotate}deg)`, offset: 0.72 },
        {
          transform: `translateY(${fallDistance + bounceUp}px) rotate(${rotate / 2}deg)`,
          offset: 0.84,
        },
        {
          transform: `translateY(${fallDistance}px) rotate(${rotate * 0.75}deg)`,
          offset: 0.94,
        },
        { transform: `translateY(${fallDistance}px) rotate(${rotate * 0.75}deg)`, offset: 1 },
      ],
      { duration: FALL_DURATION_MS, easing: "cubic-bezier(0.33, 0, 0.67, 1)", fill: "forwards" },
    );

    return () => {
      animation.cancel();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eggPhase, eggBox, fallDistance]);

  return (
    <div
      ref={rootRef}
      data-photo={open ? "open" : "closed"}
      className="grid-row-line relative px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-4 lg:py-[var(--hero-wordmark-py)]"
    >
      {/*
        Photo layer — ABOVE the typography (z-20 against the h1's z-10), so it
        reads as a physical print laid on top of the page rather than something
        emerging from behind it.

        Layer order: background grid -> name -> photograph.

        Desktop places it in the upper-right so it clips the tail of "ranjan."
        by roughly a quarter of its own width; the rest sits over open page, so
        the name stays clearly legible and dominant. Mobile keeps it below the
        name, where the smaller type has no room to spare.
      */}
      <div
        aria-hidden={!open}
        role="button"
        tabIndex={open ? 0 : -1}
        aria-label={
          flipped
            ? "Flip back to photo of Nilesh Ranjan"
            : "Flip photo to see a favourite of mine"
        }
        onClick={flipPhoto}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            flipPhoto();
          }
        }}
        className="reveal-photo interactive absolute z-20 right-[var(--spacing-page-x)] top-[calc(100%-1.5rem)] w-[clamp(120px,34vw,150px)] lg:right-[5%] lg:top-[6%] lg:w-[clamp(175px,16.5vw,260px)]"
        style={{ perspective: "900px" }}
      >
        {/*
          Card flip: clicking the revealed photo rotates it 180deg to a back
          face carrying two of his favourite anime clips, stacked. The front
          face stays in flow so the card's size never changes; the back face
          is absolutely stretched over the same box. Back-face clips mount
          only after the first flip, so their ~390KB never costs a page load.
        */}
        <div
          className="flip-card relative"
          style={{
            transformStyle: "preserve-3d",
            transition: "transform 650ms cubic-bezier(0.33, 0, 0.67, 1)",
            transform: flipped ? "rotateY(180deg)" : "none",
          }}
        >
          <div style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}>
            <img
              src={PHOTO_SRC}
              alt="Nilesh Ranjan"
              width={1280}
              height={1280}
              /* Square original, ratio preserved. Not cropped, not framed. */
              className="w-full h-auto block select-none"
              draggable={false}
              loading="lazy"
              decoding="async"
              style={{
                // Just enough separation to read as a physical print on the page.
                // Deliberately not a card shadow.
                boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
              }}
            />
            <span className="reveal-caption block type-metadata text-[var(--color-text-secondary)] mt-2">
              yeah, that&apos;s me.
            </span>
          </div>
          <div
            aria-hidden={!flipped}
            className="absolute inset-0 overflow-hidden"
            style={{
              transform: "rotateY(180deg)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          >
            <div className="flex flex-col h-full">
              <div
                className="relative flex-1 overflow-hidden"
                style={{
                  background: "#000",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
                }}
              >
                {loadBack &&
                  (FAV_CLIPS[clipIdx].v ? (
                    <video
                      key={clipIdx}
                      src={FAV_CLIPS[clipIdx].v}
                      className="absolute inset-0 w-full h-full object-cover block"
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      disableRemotePlayback
                    />
                  ) : (
                    <img
                      key={clipIdx}
                      src={FAV_CLIPS[clipIdx].img}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover block"
                      draggable={false}
                    />
                  ))}
              </div>
              {loadBack && (
                <span className="reveal-caption block type-metadata text-[var(--color-text-secondary)] mt-2">
                  i love {FAV_CLIPS[clipIdx].t}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* The name. Sits above the photo so the glyphs remain dominant. */}
      <h1
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-label={
          open ? "Hide photo of Nilesh Ranjan" : "Show photo of Nilesh Ranjan"
        }
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        }}
        className="wordmark-trigger type-display text-[var(--color-text-primary)] select-none relative z-10 w-fit"
      >
        <span className="wm-nobox wordmark-grad">
          nilesh ranjan
          <span
            ref={periodRef}
            onPointerEnter={onPeriodPointerEnter}
            onPointerLeave={onPeriodPointerLeave}
            style={{
              opacity: eggPhase === "running" && !restoring ? 0 : 1,
              transition: `opacity ${TEMP_PERIOD_FADE_MS}ms ease`,
            }}
            className="text-[var(--color-accent)]"
          >
            .
          </span>
        </span>
      </h1>

      {/* Hidden period easter egg — temporary layer. Both pieces are
          pointer-events: none and `position: fixed` at the exact viewport
          coordinates measured from the real period at trigger time (Option
          A) — the same coordinate system used to calculate the fall
          distance, so nothing here mixes relative and viewport coordinates.
          Neither ever affects layout. */}
      {eggPhase === "running" && eggBox && (
        <>
          <span
            ref={fallingPeriodRef}
            aria-hidden="true"
            className="type-display text-[var(--color-accent)] fixed z-10 select-none pointer-events-none"
            style={{
              left: eggBox.left,
              top: eggBox.top,
              opacity: restoring ? 0 : 1,
              transition: `opacity ${TEMP_PERIOD_FADE_MS}ms ease`,
            }}
          >
            .
          </span>

          {/* Positioning wrapper: fixed at the settled period's vertical
              center, on whichever side has room. The reveal motion itself
              (opacity + translateY) lives on the inner span via the
              standalone `translate` CSS property, so it never collides with
              the wrapper's own centering transform. */}
          <span
            aria-hidden="true"
            className="fixed z-10 pointer-events-none"
            style={{
              top: eggBox.top + fallDistance + eggBox.height / 2,
              transform: "translateY(-50%)",
              ...(messageSide === "right"
                ? { left: eggBox.left + eggBox.width + 10 }
                : { right: `calc(100vw - ${eggBox.left - 10}px)` }),
            }}
          >
            <span
              className="type-metadata text-[var(--color-text-secondary)] select-none whitespace-nowrap block"
              style={{
                opacity: showMessage ? 1 : 0,
                translate: showMessage ? "0 0" : "0 3px",
                transition: `opacity ${showMessage ? MESSAGE_IN_MS : MESSAGE_OUT_MS}ms ease, translate ${showMessage ? MESSAGE_IN_MS : MESSAGE_OUT_MS}ms ease`,
              }}
            >
              you found something.
            </span>

            {/* The only interactive piece of the temporary layer — the rest
                stays pointer-events: none. Calls the EXISTING shared
                AudioProvider action; no new audio element, no new music
                state. */}
            <button
              type="button"
              onClick={handlePlayClick}
              aria-label="Play something using the existing music player"
              className="type-metadata text-[var(--color-accent)] select-none whitespace-nowrap block mt-1 interactive hover:opacity-70 focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-2 focus-visible:rounded-sm"
              style={{
                opacity: showMessage ? 1 : 0,
                translate: showMessage ? "0 0" : "0 3px",
                transition: `opacity ${showMessage ? MESSAGE_IN_MS : MESSAGE_OUT_MS}ms ease, translate ${showMessage ? MESSAGE_IN_MS : MESSAGE_OUT_MS}ms ease`,
                pointerEvents: showMessage ? "auto" : "none",
              }}
            >
              play something →
            </button>
          </span>
        </>
      )}
    </div>
  );
}
