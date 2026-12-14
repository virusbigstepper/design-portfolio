"use client";

import { useAudio } from "@/components/audio/AudioProvider";
import { CdMark } from "@/components/layout/CdMark";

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
 * PLAYING STATE: while a track is actually playing, the signature becomes a
 * small spinning disc in the same 36px footprint, and it turns back into the
 * virus the moment playback stops. Both layers live inside the same unchanged
 * 44px button, so the click target, the hover tilt, the "again?" hint and the
 * back-to-top behaviour are all untouched. The mark only READS the existing
 * audio state; nothing in the player or the audio provider changes.
 *
 * The swap rides on the layer wrappers, never on the mark itself: the virus
 * PNG keeps its own opacity and its .virus-mark hover tilt exactly as they
 * were, and the disc brightens on hover the same way. Under
 * prefers-reduced-motion the disc still appears but does not spin — the disc
 * itself is the signal.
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

export function VirusMark() {
  const { playing } = useAudio();

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      className="group fixed bottom-6 lg:bottom-8 right-[var(--spacing-page-x)] lg:right-[var(--spacing-page-x-lg)] z-40 flex items-center justify-center w-11 h-11 focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-4 focus-visible:rounded-full"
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
          opacity: playing ? 0 : 1,
          transform: playing ? "scale(0.88) rotate(-10deg)" : "scale(1) rotate(0deg)",
          transition: SWAP_EASE,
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

      {/* Playing state: the same footprint as a disc, spun by .cd-spin. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{
          opacity: playing ? 1 : 0,
          transform: playing ? "scale(1)" : "scale(0.88)",
          transition: SWAP_EASE,
        }}
      >
        <CdMark
          className={`cd-mark w-[34px] h-[34px] text-[var(--color-text-primary)] opacity-70 group-hover:opacity-100 ${
            playing ? "cd-spin" : ""
          }`}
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
        again?
      </span>
    </button>
  );
}
