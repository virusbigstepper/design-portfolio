/**
 * Header
 *
 * Extremely minimal utility header.
 * LEFT: "product & graphic designer"
 * RIGHT: theme toggle + music control + "view resume →" + email
 *
 * The music control is a second surface onto the same shared AudioProvider
 * state as the footer player (see HeaderMusicControl) — it is always
 * rendered, starting in a "play music" state, and never depends on whether
 * a track happens to be loaded yet.
 */

import { HeaderMusicControl } from "@/components/audio/HeaderMusicControl";
import { Grid, GridSection } from "@/components/layout/Grid";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

export function Header() {
  return (
    <header className="grid-row-line sticky top-0 z-50 flex items-center justify-between border-b border-[var(--color-grid-line)] bg-[var(--color-bg)] px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-4">
      <div className="flex items-center gap-2">
        <span
          className="inline-block w-2 h-2 rounded-full bg-[var(--color-text-primary)]"
          aria-hidden="true"
        />
        <span className="type-body text-[var(--color-text-secondary)]">
          product & graphic designer
        </span>
      </div>

      <div className="flex items-center gap-4 sm:gap-5">
        <ThemeToggle />
        <HeaderMusicControl />
        <a
          href="/Nilesh%20Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2 type-nav text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] interactive"
          aria-label="View resume (PDF)"
        >
          <span className="link-line">view resume</span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="text-[var(--color-accent)] link-nudge"
            aria-hidden="true"
          >
            <circle cx="8" cy="8" r="7.5" stroke="currentColor" />
            <path
              d="M6 5l3 3-3 3"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
        <a
          href="mailto:nileshranjan2005@gmail.com"
          className="hidden sm:inline type-nav text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] link-line interactive"
        >
          nileshranjan2005@gmail.com
        </a>
      </div>
    </header>
  );
}

/**
 * StickyHeader — the header block, pinned.
 *
 * The wrapper is what sticks, not the <header> itself: a sticky element can
 * only travel inside its parent's box, and the header's own parents are
 * exactly as tall as the header. Wrapping the grid row means the containing
 * block is the page, so the bar stays put while the page scrolls under it —
 * no hiding, no shrinking, no drift.
 */
export function StickyHeader() {
  return (
    <div className="sticky top-0 z-50 bg-[var(--color-bg)]">
      <Grid>
        <GridSection noBorderTop>
          <Header />
        </GridSection>
      </Grid>
    </div>
  );
}
