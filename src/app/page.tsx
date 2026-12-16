import { Grid, GridSection } from "@/components/layout/Grid";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Wordmark } from "@/components/hero/Wordmark";
import { Intro } from "@/components/hero/Intro";
import { CurrentStatus } from "@/components/hero/CurrentStatus";
import { WorkCategories } from "@/components/hero/WorkCategories";
import { DesktopFolder } from "@/components/hero/DesktopFolder";
import { SelectedWork } from "@/components/work/SelectedWork";
import { Epigraph } from "@/components/layout/Epigraph";
import { HeroSky } from "@/components/hero/HeroSky";
import { SkyScene, SkySceneRidges } from "@/components/hero/SkyScene";

export default function Home() {
  return (
    <Grid>
      {/*
        Option B, the coded night scene, is only painted when the URL asks for
        it (?bg=scene), so the monochrome weather stays the default while the
        two are compared. One line, no server work, no extra request.
      */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "var q=location.search;if(q.indexOf('bg=scene')>-1)document.documentElement.classList.add('bg-scene');if(q.indexOf('bg=hero')>-1)document.documentElement.classList.add('bg-hero');if(q.indexOf('bg=mono')>-1)document.documentElement.classList.add('bg-mono');if(q.indexOf('bg=terrain')>-1){document.documentElement.classList.add('bg-mono');document.documentElement.setAttribute('data-scene','terrain');}",
        }}
      />
      {/*
        Hero — one viewport tall, but not FORCED to it.

        `min-h` rather than `h`: with a fixed height the flex children cannot
        shrink below their own content, so on shorter viewports (a 1700x900
        window leaves roughly 780px of usable height) the content row overflowed
        the box and the category list collided with Selected Work below.
        With a minimum instead, the hero still fills exactly one viewport
        whenever the content fits, and grows by the few pixels it needs when it
        does not. No clipping, no overflow:hidden, no hardcoded pixel height.
      */}
      <div className="hero-bg flex flex-col min-h-[calc(100dvh-var(--hero-peek))]">
        {/* Weather, painted between the mountains and the page content */}
        <SkyScene />
        <HeroSky />
        <SkySceneRidges />

        {/* Header */}
        <GridSection noBorderTop>
          <Header />
        </GridSection>

        {/* Wordmark — dominant identity element. The epigraph sits straight
            under it: the role line that used to sit between them repeated the
            header label, and availability already appears in the right-hand
            column, so the hero now runs name, then quote. */}
        <GridSection>
          <Wordmark />
          <Epigraph />
        </GridSection>

        {/* Hero content row: 3-column editorial composition — fills remaining space */}
        <GridSection className="flex-1 min-h-0 flex flex-col">
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)]">
            {/* Left column: Intro + selected work label */}
            <div className="py-6 lg:pt-[var(--hero-row-pt)] lg:pb-[var(--hero-row-pb)] lg:pr-6 flex flex-col justify-between gap-6 lg:gap-[var(--hero-col-gap)] lg:border-r lg:border-[var(--color-grid-line)]">
              <Intro />
              <div className="flex items-end justify-between">
                <div className="group">
                  <span className="type-label text-[var(--color-text-secondary)]">
                    selected
                  </span>
                  <p className="type-section-title text-[var(--color-text-primary)] flex items-baseline gap-2">
                    work
                    <span
                      className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] dot-react"
                      aria-hidden="true"
                    />
                  </p>
                </div>
                <a
                  href="#selected-work"
                  className="group flex items-center justify-center w-7 h-7 rounded-full border border-[var(--color-accent)] text-[var(--color-accent)] interactive hover:bg-[var(--color-accent)] hover:text-[var(--color-bg)]"
                  aria-label="Scroll to selected work"
                >
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"
                       className="link-nudge-y">
                    <path d="M6 2v8M3.5 7.5L6 10l2.5-2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Center column: Desktop folder */}
            <div className="py-6 lg:pt-[var(--hero-row-pt)] lg:pb-[var(--hero-row-pb)] flex items-center justify-center lg:border-r lg:border-[var(--color-grid-line)]">
              <DesktopFolder />
            </div>

            {/*
              Right column: Status + Categories as ONE responsive composition.
              Both blocks sit in the same flex flow with a token-driven gap, so
              the category list is never positioned by a fixed offset that
              assumes a tall monitor — it simply moves up as the gap tightens.
              The bottom padding token guarantees clear space under
              "04 Experiments" at every height tier.
            */}
            <div className="py-6 lg:pt-[var(--hero-row-pt)] lg:pb-[var(--hero-row-pb)] lg:pl-6 flex flex-col justify-between gap-6 lg:gap-[var(--hero-col-gap)]">
              <CurrentStatus />
              <WorkCategories />
            </div>
          </div>
        </GridSection>
      </div>

      {/* Selected Work section */}
      <GridSection>
        <SelectedWork />
      </GridSection>

      {/* Footer — editorial colophon, after all portfolio content */}
      <Footer />
    </Grid>
  );
}
