"use client";

import { FooterPlayer } from "@/components/audio/FooterPlayer";
import { Reveal } from "@/components/motion/Reveal";
import { SiteLink } from "@/components/ui/SiteLink";

/**
 * Footer
 *
 * Editorial colophon / index page — NOT a conventional dark website footer.
 *
 * Design rules:
 * - same background as the rest of the site (no dark block)
 * - very small typography, generous whitespace
 * - thin, low-contrast grid lines continuing the editorial grid
 * - small blue dot after each column heading (existing visual language)
 * - no large CTA, no oversized branding, no big social icons
 *
 * Structure:
 * - Four columns: read more / make stuff / listen / let's connect
 * - A restrained, non-functional music visual beside the "listen" column
 * - Thin divider, then a small metadata row
 *
 * Back-to-top now lives on the persistent VirusMark control (see
 * components/layout/VirusMark.tsx), not in this footer.
 */

/** Small blue dot used after every footer column heading. */
function Dot() {
  return (
    <span
      className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shrink-0 dot-react"
      aria-hidden="true"
    />
  );
}

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="group flex items-center gap-1.5 mb-4 w-fit">
      <h3 className="type-label text-[var(--color-text-secondary)]">
        {children}
      </h3>
      <Dot />
    </div>
  );
}

/** Non-navigational list — these are interests, not links (no href exists
 *  for these yet; kept as plain text with the same visual language rather
 *  than fabricating a broken route). */
function PlainList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="type-body-sm text-[var(--color-text-primary)] w-fit interactive hover:text-[var(--color-text-secondary)]"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/**
 * "let's connect" — typography-only links, no icons.
 *
 * Real values, supplied directly: email uses mailto: (no target="_blank" —
 * mail clients should open in place, not a new tab); the three socials open
 * in a new tab with rel="noopener noreferrer". The email's visible text IS
 * the address itself (no separate "email" label). At 12px it measures
 * 163.4px, a hair wider than the 163px half-column at 390, which used to
 * break it mid-word, so from 390px up it is kept on one line and the half
 * pixel it spills goes into the page margin. Below 390 the column is too
 * narrow to hold it, so it still wraps there rather than crossing the edge.
 */
const CONNECT_LINKS: {
  label: string;
  href: string;
  external: boolean;
}[] = [
  { label: "nileshranjan2005@gmail.com", href: "mailto:nileshranjan2005@gmail.com", external: false },
  { label: "instagram", href: "https://www.instagram.com/virusbigstepper/", external: true },
  { label: "linkedin", href: "https://www.linkedin.com/in/nilesh-ranjan-1177742a0/", external: true },
  { label: "behance", href: "https://www.behance.net/virusdzns", external: true },
];

/**
 * Minimal music visual — now a functional player.
 * See components/audio/FooterPlayer.tsx. Visual language is unchanged.
 */

export function Footer() {
  return (
    <footer className="grid-row-line relative">
      <h2 className="sr-only">Site information</h2>

      {/* Revealed as ONE composition — the four columns and the metadata row
          arrive together rather than as a dozen separate animations. */}
      <Reveal className="relative z-10">
        {/* Four primary columns */}
        <div className="grid grid-cols-2 lg:grid-cols-4 px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-10 lg:py-14 gap-y-10 gap-x-6 lg:gap-x-0">
        {/* Column 1 — read more */}
<div className="lg:pr-6 lg:border-r lg:border-[var(--color-grid-line)]">
  <ColumnHeading>read more</ColumnHeading>

  <ul className="flex flex-col gap-1.5">
    <li>
      <SiteLink
        href="/read/random-thoughts"
        className="type-body-sm text-[var(--color-text-primary)] hover:text-[var(--color-accent)] link-line inline-block w-fit interactive"
      >
        random thoughts
      </SiteLink>
    </li>
    <li>
      <SiteLink
        href="/read/fiction"
        className="type-body-sm text-[var(--color-text-primary)] hover:text-[var(--color-accent)] link-line inline-block w-fit interactive"
      >
        fiction
      </SiteLink>
    </li>
    <li>
      <SiteLink
        href="/read/design-books"
        className="type-body-sm text-[var(--color-text-primary)] hover:text-[var(--color-accent)] link-line inline-block w-fit interactive"
      >
        design books
      </SiteLink>
    </li>
  </ul>
</div>

        {/* Column 2 — make stuff */}
        <div className="lg:px-6 lg:border-r lg:border-[var(--color-grid-line)]">
          <ColumnHeading>make stuff</ColumnHeading>
          <ul className="flex flex-col gap-1.5">
            <li>
              <SiteLink
                href="/make/process"
                className="type-body-sm text-[var(--color-text-primary)] hover:text-[var(--color-accent)] link-line inline-block w-fit interactive"
              >
                process
              </SiteLink>
            </li>
            <li>
              <SiteLink
                href="/make/downloads"
                className="type-body-sm text-[var(--color-text-primary)] hover:text-[var(--color-accent)] link-line inline-block w-fit interactive"
              >
                downloads
              </SiteLink>
            </li>
          </ul>
        </div>

        {/* Column 3 — listen (+ music player) */}
        <div className="lg:px-6 lg:border-r lg:border-[var(--color-grid-line)]">
          <ColumnHeading>listen</ColumnHeading>
          <FooterPlayer />
        </div>

        {/* Column 4 — let's connect */}
        <div className="lg:pl-6">
          <ColumnHeading>let&apos;s connect</ColumnHeading>
          <ul className="flex flex-col gap-1.5 max-w-full">
            {CONNECT_LINKS.map((link) => (
              <li key={link.label} className="max-w-full">
                <a
                  href={link.href}
                  {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className={`type-body-sm text-[var(--color-text-primary)] hover:text-[var(--color-accent)] link-line inline-block max-w-full ${
                    link.external
                      ? "w-fit"
                      : "break-all min-[390px]:break-normal min-[390px]:whitespace-nowrap"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Thin divider + bottom metadata row. Extra bottom padding on mobile
          only, so this row's content clears the fixed VirusMark control
          (bottom-right, ~68px tall hit area) rather than sitting directly
          beneath it at the very end of the page. */}
      <div className="relative grid-row-line px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-4 pb-20 lg:pb-4">
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-y-3 gap-x-6">
          <span className="type-metadata text-[var(--color-text-muted)]">
            © 2026 nilesh ranjan.
          </span>

          <div className="flex items-center gap-6">
            <span className="group flex items-center gap-1.5 type-metadata text-[var(--color-text-secondary)]">
              based in india
              <Dot />
            </span>
            <span className="group flex items-center gap-1.5 type-metadata text-[var(--color-text-secondary)]">
              available for work
              <Dot />
            </span>
          </div>
        </div>

        {/* MOCK: the watercolour stems from the reference pin. It lives inside
            the metadata row now, so its top edge is the divider itself and it
            grows down from that line instead of rising up through the connect
            column: on a phone the band under the divider is the only place
            with room, and the heads sit just below the line, clear of behance
            and the other links.

            It is sized by the band rather than by a fixed height (inset-y-0
            plus h-full), so it always starts exactly on the line and ends on
            the footer's edge whatever the row's height turns out to be. Width
            follows the drawing's own aspect (300x349).

            Desktop keeps the earlier placement, in the white to the right of
            the connect column and above the divider: the band under the
            divider there is only ~48px tall, which would shrink the drawing
            to a stamp. Its height is 131px rather than the old 160px because
            the asset's empty top band is now cropped off: same drawing, same
            size on screen, same place, minus 63px of nothing.

            The artwork is a WebP with the paper keyed out (white to alpha), so
            it needs no blend mode and sits on either surface without a box
            behind it. Dark mode recolours the ink rather than dimming it: at
            its real colour the watercolour composites to a luminance of ~22
            against a #121211 field of 18, i.e. it disappears, so it is drawn
            in paper white instead (see globals.css). It is a background layer:
            z-0, with the row's own text lifted to z-10 above it. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/flowers-sway.webp"
          alt=""
          aria-hidden="true"
          className="flowers-sway pointer-events-none absolute inset-y-0 right-[var(--spacing-page-x)] z-0 h-full w-auto select-none lg:inset-y-auto lg:right-[var(--spacing-page-x-lg)] lg:bottom-[40px] lg:h-[131px]"
        />
      </div>
      </Reveal>
    </footer>
  );
}
