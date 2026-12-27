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

        {/* MOCK: the watercolour stems from the reference pin, standing on the
            divider.

            The drawing's BASE sits on the divider and it grows UPWARD from
            that line, behind the columns, the way it does at 1440: on a phone
            the connect column is the bottom-right cell, so the cluster rises
            through it and its heads reach into the row above. Nothing hangs
            below the line, and the copyright row stays clean.

            Anchoring: the img is a child of this row and `bottom-full` puts
            its bottom edge on the row's top padding edge, which is the bottom
            edge of the divider border, so the stems rest on the line itself
            rather than under it. The asset's empty top band is already
            cropped away, so the tallest stem is the asset's own top row.

            It is a background layer: `-z-10` on the phone paints it behind
            every in-flow line of the footer (headings, links, the player) with
            no z-index needed on the columns; desktop keeps z-0 because nothing
            there overlaps it.

            The same `bottom-full` applies at 1440, so the desktop base rests
            on the divider too instead of crossing it by 8px the way the old
            `lg:bottom-[40px]` did. Height there stays 131px (160 x 286/349),
            the same on-screen size it has always had; it simply sits 8px
            higher now that its base is on the line.

            Height on the phone is picked by eye at 390: 210px tall, 220px wide
            on the 300x286 asset, which fills the connect column's width and
            lifts the heads just into the row above.

            The artwork is a WebP with the paper keyed out (white to alpha), so
            it needs no blend mode and sits on either surface without a box
            behind it. Dark mode recolours the ink rather than dimming it: at
            its real colour the watercolour composites to a luminance of ~22
            against a #121211 field of 18, i.e. it disappears, so it is drawn
            in paper white instead, and dimmed on the phone where it runs
            behind the links (see globals.css). */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/flowers-sway.webp"
          alt=""
          aria-hidden="true"
          className="flowers-sway pointer-events-none absolute bottom-full right-[var(--spacing-page-x)] -z-10 h-[210px] w-auto select-none lg:right-[var(--spacing-page-x-lg)] lg:z-0 lg:h-[131px]"
        />
      </div>
      </Reveal>
    </footer>
  );
}
