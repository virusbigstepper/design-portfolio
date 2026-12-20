import type { Metadata } from "next";
import { Grid, GridSection } from "@/components/layout/Grid";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { ArchiveBrowser } from "@/components/archive/ArchiveBrowser";
import { ARCHIVE_COUNT, ARCHIVE_CATEGORIES, type ArchiveFilter } from "@/data/visualArchive";
import { SiteLink } from "@/components/ui/SiteLink";

export const metadata: Metadata = {
  title: "Visual Archive — Nilesh Ranjan",
  description:
    "A collection of graphics, headers, covers, posters and experiments.",
};

/**
 * Visual Archive — the full experience opened through "explore".
 *
 * Layer order, top to bottom:
 *   GLOBAL NAV      (Header, normal flow)
 *   ARCHIVE INTRO   (this file)
 *   STICKY NAV      (inside ArchiveBrowser, z-20, opaque)
 *   VIEWPORT        (inside ArchiveBrowser, clipped)
 *   FOCUS MODE      (z-100, above everything)
 *
 * Browsing lives in ArchiveBrowser: the stack for "all", an index for each
 * category, and Focus Mode from either.
 */
export default async function ArchivePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  /* Deep link support: /archive?category=experiments lands straight on that
     filter. Anything unrecognised falls back to the full archive. */
  const { category } = await searchParams;
  const valid = ARCHIVE_CATEGORIES.some((c) => c.id === category);
  const initialCategory = (valid ? category : "best") as ArchiveFilter;

  return (
    <Grid>
      <GridSection noBorderTop>
        <Header />
      </GridSection>

      {/* Archive intro — deliberately compact */}
      <GridSection>
        <Reveal className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] pt-8 lg:pt-10 pb-6">
          <SiteLink
            href="/"
            className="group inline-flex items-center gap-2 type-label text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] interactive mb-8"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"
                 className="link-nudge-back">
              <path d="M8.5 3L4.5 7l4 4" stroke="currentColor" strokeWidth="1.2"
                    strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="link-line">index</span>
          </SiteLink>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="type-index text-[var(--color-accent)]">01</span>
              <h1 className="type-project-title text-[var(--color-text-primary)] mt-1">
                visual archive
              </h1>
              <p className="type-body-sm text-[var(--color-text-secondary)] mt-3 max-w-[380px]">
                a collection of graphics, headers, covers, posters and
                experiments.
              </p>
            </div>

            <p className="type-label text-[var(--color-text-muted)] tabular-nums">
              {ARCHIVE_COUNT} pieces
            </p>
          </div>
        </Reveal>
      </GridSection>

      {/* Sticky category nav + archive viewport + focus mode */}
      <ArchiveBrowser initialCategory={initialCategory} />

      <Footer />
    </Grid>
  );
}
