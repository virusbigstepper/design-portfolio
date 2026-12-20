import type { Metadata } from "next";
import { Grid, GridSection } from "@/components/layout/Grid";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { SelectedWorkIndex } from "@/components/work/SelectedWorkIndex";
import { selectedWork, PROJECT_COUNT } from "@/data/selectedWork";
import { SiteLink } from "@/components/ui/SiteLink";

export const metadata: Metadata = {
  title: "Selected Work — Nilesh Ranjan",
  description:
    "A selection of product, identity and visual work by Nilesh Ranjan.",
};

/**
 * Selected Work — the curated editorial index reached by opening the hero folder.
 *
 * Inherits the site shell wholesale: same off-white background, same vertical
 * grid lines, same header and footer, same type scale, same motion tokens.
 * Nothing new is introduced visually.
 *
 * The introduction is deliberately compact so the four projects dominate.
 */
export default function SelectedWorkPage() {
  return (
    <Grid>
      <GridSection noBorderTop>
        <Header />
      </GridSection>

      {/* Introduction — kept small on purpose */}
      <GridSection>
        <Reveal className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-8 lg:py-12">
          {/* Minimal way back, matching the existing link language. */}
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

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="type-label text-[var(--color-text-secondary)]">
                selected
              </span>
              <h1 className="type-section-title text-[var(--color-text-primary)] flex items-baseline gap-2">
                work
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]"
                  aria-hidden="true"
                />
              </h1>
              <p className="type-body-sm text-[var(--color-text-secondary)] mt-3 max-w-[320px]">
                a selection of product, identity and visual work.
              </p>
            </div>

            <p className="type-label text-[var(--color-text-muted)] tabular-nums">
              {String(PROJECT_COUNT).padStart(2, "0")} projects
            </p>
          </div>
        </Reveal>
      </GridSection>

      {/* The four editorial compositions */}
      <SelectedWorkIndex entries={selectedWork} />

      {/* Breathing room, then an understated continuation prompt */}
      <GridSection>
        <Reveal className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-20 lg:py-32">
          <p className="type-label text-[var(--color-text-muted)] mb-2">
            still curious?
          </p>
          <SiteLink
            href="/archive"
            className="group inline-flex items-center gap-2 type-body text-[var(--color-accent)] interactive"
          >
            <span className="link-line">explore the archive</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"
                 className="link-nudge">
              <path d="M2.5 7h8M7.5 4l3 3-3 3" stroke="currentColor" strokeWidth="1.2"
                    strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </SiteLink>
        </Reveal>
      </GridSection>

      {/* Existing footer — no second footer design */}
      <Footer />
    </Grid>
  );
}
