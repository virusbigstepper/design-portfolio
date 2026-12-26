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

"use client";

import { useEffect, useState } from "react";

import { HeaderMusicControl } from "@/components/audio/HeaderMusicControl";
import { Grid, GridSection } from "@/components/layout/Grid";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

/* MOCK: the bar as a floating pill. "plain" is the live bar; "pill" is the
   pill all the time; "pillOnScroll" keeps the plain bar over the hero and
   swaps to a tighter pill once the hero is behind you. Nothing moves. */
export type HeaderVariant = "plain" | "pill" | "pillOnScroll";

/* MOCK: how the mail option shows. "text" is the live treatment (the address
   as a link on desktop, hidden on phone); "both" keeps that address and adds
   the circular button; "button" is the circular button on its own. */
export type MailMode = "text" | "both" | "button";

/* MOCK: circular mail button, the site's accent blue, envelope glyph. */
function MailButton() {
  return (
    <a
      href="mailto:nileshranjan2005@gmail.com"
      aria-label="Email Nilesh"
      title="nileshranjan2005@gmail.com"
      className="mail-btn interactive inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] transition-transform duration-200 hover:scale-[1.08] focus-visible:scale-[1.08]"
    >
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
        <path d="M3.2 6.4 12 13l8.8-6.6" />
      </svg>
    </a>
  );
}

const PILL =
  "flex items-center gap-4 rounded-full border border-[var(--color-border)] " +
  "bg-[color-mix(in_srgb,var(--color-bg)_98%,transparent)] backdrop-blur-md " +
  "shadow-[0_1px_2px_rgba(0,0,0,0.05),0_8px_24px_rgba(0,0,0,0.04)]";

function Items({ tight = false, mail = "text" }: { tight?: boolean; mail?: MailMode }) {
  return (
    <div className={"flex items-center " + (tight ? "gap-3 sm:gap-4" : "gap-4 sm:gap-5")}>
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
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none"
          className="text-[var(--color-accent)] link-nudge" aria-hidden="true">
          <circle cx="8" cy="8" r="7.5" stroke="currentColor" />
          <path d="M6 5l3 3-3 3" stroke="currentColor" strokeWidth="1.2"
            strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
      {mail !== "button" && (
        <a
          href="mailto:nileshranjan2005@gmail.com"
          className="hidden sm:inline type-nav text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] link-line interactive"
        >
          nileshranjan2005@gmail.com
        </a>
      )}
      {mail !== "text" && <MailButton />}
    </div>
  );
}

export function Header({ variant = "plain", mail = "text" }: { variant?: HeaderVariant; mail?: MailMode }) {
  if (variant === "pill") {
    return (
      <header className="px-[var(--spacing-page-x)] pt-3 pb-1 lg:px-[var(--spacing-page-x-lg)]">
        <div className={`${PILL} mx-auto flex w-full max-w-[1180px] items-center justify-between gap-4 px-5 py-2.5 max-sm:w-fit max-sm:justify-center`}>
          <div className="hidden items-center gap-2 sm:flex">
            <span className="inline-block w-2 h-2 rounded-full bg-[var(--color-text-primary)]" aria-hidden="true" />
            <span className="type-body text-[var(--color-text-secondary)]">product &amp; graphic designer</span>
          </div>
          <Items mail={mail} />
        </div>
      </header>
    );
  }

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

      <Items mail={mail} />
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
/* MOCK: the glass surface for the pill that appears on scroll. The blur,
   transparency, hairline edge and shadow live in .pill-glass (globals.css)
   so the -webkit- prefix and the no-support fallback are in one place. */
const GLASS = "flex items-center gap-4 rounded-full pill-glass";

/* the tighter pill, on its own, centred: what "pillOnScroll" turns into once
   the hero is behind you. Same items, less air. */
function TightPill({ mail = "text" }: { mail?: MailMode }) {
  return (
    <div className={`${GLASS} gap-3 px-4 py-2`}>
      <Items tight mail={mail} />
    </div>
  );
}

function ScrollPillHeader({ mail = "text" }: { mail?: MailMode }) {
  const [past, setPast] = useState(false);

  useEffect(() => {
    const hero = document.querySelector(".dk-hero");
    const check = () => {
      const bottom = hero ? hero.getBoundingClientRect().bottom : window.innerHeight;
      setPast(bottom <= 72);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <div className="sticky top-0 z-50">
      <div className="relative">
        <div className={past ? "pointer-events-none opacity-0" : "opacity-100 transition-opacity duration-200"}>
          <Header mail={mail} />
        </div>
        <div
          className={
            "absolute inset-x-0 top-0 flex justify-center px-[var(--spacing-page-x)] pt-3 transition-opacity duration-300 " +
            (past ? "opacity-100" : "pointer-events-none opacity-0")
          }
        >
          <TightPill mail={mail} />
        </div>
      </div>
    </div>
  );
}

export function StickyHeader({
  variant = "plain",
  mail = "text",
}: {
  variant?: HeaderVariant;
  mail?: MailMode;
}) {
  if (variant === "pillOnScroll") return <ScrollPillHeader mail={mail} />;

  if (variant === "pill") {
    return (
      <div className="sticky top-0 z-50">
        <Header variant="pill" mail={mail} />
      </div>
    );
  }

  return (
    <div className="sticky top-0 z-50 bg-[var(--color-bg)]">
      <Grid>
        <GridSection noBorderTop>
          <Header mail={mail} />
        </GridSection>
      </Grid>
    </div>
  );
}
