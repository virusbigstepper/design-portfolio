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
 * The final "." is isolated into its own span so it can be tinted and
 * targeted by hover — no other layout change results from this. It stays in
 * normal document flow at all times.
 *
 * Hover the period and it goes from accent blue to text black; a beat later a
 * small prompt appears beside it, "you found something." with a
 * "play something →" action. Moving away closes it. Touch has no hover, so
 * tapping the period opens the same prompt, and that tap is kept away from
 * the name's photo toggle. Clicking the action calls the EXISTING shared
 * AudioProvider's `toggle()` — the same function the header/footer play
 * buttons already call — so it starts or resumes the current shuffled track
 * through the one shared <audio> element; it never creates a second audio
 * instance or any separate music state.
 *
 * The prompt is positioned from the period's measured viewport rect, so it
 * never affects layout. There is deliberately no pointer-capability gate: the
 * old `(hover: hover) and (pointer: fine)` check is what stopped the previous
 * version firing on touchscreen laptops, and a colour change plus a prompt is
 * safe under prefers-reduced-motion, so neither check survives.
 * ---------------------------------------------------------------------------
 */

const PHOTO_SRC = "/images/personal/nilesh-photo.JPG";
/* Back-face pick — one item fills the whole back, chosen at random on every
   flip to the back. `t` feeds the "i love ..." caption under the card. */
export const FAV_CLIPS: { v?: string; img?: string; t: string }[] = [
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
const DOT_HOVER_DELAY_MS = 220; // colour change first, prompt a beat later
const PROMPT_GRACE_MS = 260; // time the pointer gets to travel dot -> prompt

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
  /** Pointer is on the period itself — drives the blue -> black change. */
  const [dotHover, setDotHover] = useState(false);
  /** Prompt is showing. */
  const [eggOpen, setEggOpen] = useState(false);
  /** The period's viewport rect, measured once per open. */
  const [anchor, setAnchor] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    /** "right" beside the period when there is room, "below" when there is
     *  not — on a phone the period sits at the end of the name, so beside it
     *  would print the prompt over the type. */
    placement: "right" | "below";
    /** Right edge of the period, used to right-align the "below" placement. */
    right: number;
    bottom: number;
  } | null>(null);

  const { playing, toggle: togglePlayback } = useAudio();

  const mountedRef = useRef(true);
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearOpenTimer = useCallback(() => {
    if (openTimerRef.current !== null) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
  }, []);

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current !== null) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      clearOpenTimer();
      clearCloseTimer();
    };
  }, [clearOpenTimer, clearCloseTimer]);

  /** The period's exact viewport rect. Measured on open only, never per frame,
   *  so nothing here can mix a relative container's coordinates with the
   *  fixed-positioned prompt. */
  const measurePeriod = useCallback(() => {
    const el = periodRef.current;
    if (!el) return null;
    const r = el.getBoundingClientRect();
    const placement: "right" | "below" = window.innerWidth - r.right > 190 ? "right" : "below";
    return {
      left: r.left,
      top: r.top,
      width: r.width,
      height: r.height,
      placement,
      right: r.right,
      bottom: r.bottom,
    };
  }, []);

  const openEgg = useCallback(() => {
    clearOpenTimer();
    clearCloseTimer();
    const a = measurePeriod();
    if (!a) return;
    setAnchor(a);
    setEggOpen(true);
  }, [clearOpenTimer, clearCloseTimer, measurePeriod]);

  const closeEgg = useCallback(() => {
    clearOpenTimer();
    clearCloseTimer();
    setEggOpen(false);
  }, [clearOpenTimer, clearCloseTimer]);

  /** Leaving the dot gives the pointer a moment to reach the prompt, which
   *  sits a few pixels to its right. Entering the prompt cancels this. */
  const scheduleClose = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      closeTimerRef.current = null;
      if (mountedRef.current) setEggOpen(false);
    }, PROMPT_GRACE_MS);
  }, [clearCloseTimer]);

  const onPeriodPointerEnter = useCallback(() => {
    setDotHover(true);
    clearOpenTimer();
    if (eggOpen) return;
    openTimerRef.current = setTimeout(() => {
      openTimerRef.current = null;
      if (mountedRef.current) openEgg();
    }, DOT_HOVER_DELAY_MS);
  }, [eggOpen, clearOpenTimer, openEgg]);

  const onPeriodPointerLeave = useCallback(() => {
    setDotHover(false);
    clearOpenTimer();
    if (eggOpen) scheduleClose();
  }, [eggOpen, clearOpenTimer, scheduleClose]);

  /** Touch has no hover: a tap on the period opens the prompt, and is kept
   *  from bubbling up to the name, which toggles the photograph. */
  const onPeriodClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      if (!eggOpen) openEgg();
    },
    [eggOpen, openEgg],
  );

  /** "play something" — the EXISTING shared AudioProvider action, the same
   *  `toggle()` the header/footer play buttons call. Only starts or resumes;
   *  never restarts or changes the track, never touches volume or shuffle. */
  const handlePlayClick = useCallback(() => {
    if (!playing) togglePlayback();
    closeEgg();
  }, [playing, togglePlayback, closeEgg]);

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
        className="reveal-photo interactive absolute z-20 right-[var(--spacing-page-x)] top-[calc(100%+13rem)] w-[clamp(120px,34vw,150px)] lg:right-[5%] lg:top-[6%] lg:w-[clamp(175px,16.5vw,260px)]"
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
            onClick={onPeriodClick}
            className="transition-colors duration-150"
            style={{
              color: dotHover || eggOpen ? "var(--color-text-primary)" : "var(--color-accent)",
            }}
          >
            .
          </span>
        </span>
      </h1>

      {/* Period prompt. Fixed at the period's measured viewport rect, so it
          never affects layout. The wrapper is the hover region: entering it
          cancels the close, leaving it closes, which is what lets the pointer
          travel from the dot to the button. Only the button is interactive. */}
      {eggOpen && anchor && (
        <span
          onPointerEnter={clearCloseTimer}
          onPointerLeave={scheduleClose}
          className="fixed z-30 block"
          style={
            anchor.placement === "right"
              ? {
                  top: anchor.top + anchor.height / 2,
                  transform: "translateY(-50%)",
                  left: anchor.left + anchor.width + 12,
                }
              : {
                  top: anchor.bottom + 4,
                  right: `calc(100vw - ${anchor.right}px)`,
                  textAlign: "right",
                }
          }
        >
          <span className="type-metadata text-[var(--color-text-secondary)] select-none whitespace-nowrap block">
            you found something.
          </span>
          <button
            type="button"
            onClick={handlePlayClick}
            aria-label="Play something using the existing music player"
            className="type-metadata text-[var(--color-accent)] select-none whitespace-nowrap block mt-1 interactive hover:opacity-70 focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-2 focus-visible:rounded-sm"
          >
            play something →
          </button>
        </span>
      )}
    </div>
  );
}
