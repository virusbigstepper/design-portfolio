import type { ReactNode } from "react";
import { Grid, GridSection } from "@/components/layout/Grid";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { SiteLink } from "@/components/ui/SiteLink";

/**
 * WorkPageShell
 *
 * Shared frame for the project routes. It reuses the existing header, grid,
 * type scale and footer rather than introducing any new visual language — the
 * routes exist so the homepage's links and interactions have somewhere to go.
 */
export function WorkPageShell({
  number,
  title,
  category,
  description,
  children,
}: {
  number: string;
  title: string;
  category: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <Grid>
      <GridSection noBorderTop>
        <Header />
      </GridSection>

      {/* Project masthead */}
      <GridSection>
        <Reveal className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-8 lg:py-10">
          <SiteLink
            href="/"
            className="group inline-flex items-center gap-2 type-label text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] interactive mb-6"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M8.5 3L4.5 7l4 4" stroke="currentColor" strokeWidth="1.2"
                    strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="link-line">index</span>
          </SiteLink>

          <div className="flex flex-col gap-2">
            <span className="type-index text-[var(--color-accent)]">{number}</span>
            <h1 className="type-project-title text-[var(--color-text-primary)]">
              {title}
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="type-label text-[var(--color-text-secondary)]">
                {category}
              </span>
              <span
                className="inline-block w-1 h-1 rounded-full bg-[var(--color-accent)]"
                aria-hidden="true"
              />
            </div>
            <p className="type-body-sm text-[var(--color-text-secondary)] max-w-[420px] mt-2">
              {description}
            </p>
          </div>
        </Reveal>
      </GridSection>

      {children}

      <Footer />
    </Grid>
  );
}
