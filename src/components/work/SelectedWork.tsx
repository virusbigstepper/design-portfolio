/**
 * SelectedWork
 *
 * Dense asymmetric editorial grid for the four featured projects.
 * Target: approximately 1–1.5 desktop viewport heights total.
 *
 * Layout hierarchy:
 * - Row 1: Gravity Product (primary, large landscape) + Gravity Identity (secondary, square)
 * - Row 2: Visual Archive (mosaic) + Gravity Carousels (multi-slide)
 *
 * Integrated into the visible editorial grid, NOT generic rounded cards.
 */

import { projects } from "@/data/projects";
import { Placeholder } from "@/components/ui/Placeholder";
import { ArchiveGallery } from "@/components/work/ArchiveGallery";
import { featuredArchive, carouselSlides } from "@/data/archive";
import { Reveal } from "@/components/motion/Reveal";
import { CursorTarget } from "@/components/motion/CursorTarget";

/**
 * Visual Archive homepage preview — curated selection.
 *
 * Artwork data (sources, native ratios, lightbox metadata) lives in
 * src/data/archive.ts. `ratio` is each file's true aspect ratio (width /
 * height), used both as the box aspect-ratio and as the flex-grow factor so
 * that artworks inside a band render at identical heights, fill the band width
 * exactly, and are never cropped.
 *
 *   squares    1080x1080 / 3000x3000  -> 1
 *   portraits  2480x3508 (A-series)   -> 0.707
 *
 * Band 1 = dominant anchors (~2x the height of band 2), Band 2 = supporting.
 */
const ARCHIVE_BANDS = [
  featuredArchive.slice(0, 2),
  featuredArchive.slice(2, 6),
];

function ProjectText({
  number,
  title,
  category,
  description,
  route,
  linkLabel,
}: {
  number: string;
  title: string;
  category: string;
  description: string;
  route: string;
  linkLabel: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="type-index text-[var(--color-accent)]">
        {number}
      </span>
      <h3 className="type-project-title text-[var(--color-text-primary)] whitespace-pre-line">
        {title}
      </h3>
      <p className="type-body-sm text-[var(--color-text-secondary)] max-w-[260px] mt-1">
        {description}
      </p>
      <a
        href={route}
        className="group flex items-center gap-2 type-label text-[var(--color-accent)] mt-2 w-fit interactive hover:opacity-80"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"
             className="link-nudge">
          <path d="M1.5 2.5h9v7h-9z" stroke="currentColor" strokeWidth="1" />
          <path d="M1.5 2.5l2.5-1.5h2l2.5 1.5" stroke="currentColor" strokeWidth="1" />
        </svg>
        <span className="link-line">{linkLabel}</span>
      </a>
    </div>
  );
}

/** Flip to true once the Gravity product and identity case studies have real assets. */
const SHOW_UNFINISHED_PROJECTS = false;

export function SelectedWork() {
  const [gravityProduct, gravityIdentity, visualArchive, gravityCarousels] =
    projects;

  return (
    <section id="selected-work" aria-labelledby="selected-work-heading">
      <h2 id="selected-work-heading" className="sr-only">
        Selected Work
      </h2>

      {/* Row 1: Gravity Product (2/3 width) + Gravity Identity (1/3 width) */}
      {SHOW_UNFINISHED_PROJECTS && (
      <div className="grid-row-line grid grid-cols-1 lg:grid-cols-3">
        {/* Gravity Product — primary, large landscape */}
        <div className="lg:col-span-2 grid grid-cols-1 lg:grid-cols-[auto_1fr] lg:border-r lg:border-[var(--color-grid-line)]">
          <Reveal className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-6 lg:py-8 flex flex-col justify-center">
            <ProjectText
              number={gravityProduct.number}
              title={gravityProduct.title}
              category={gravityProduct.category}
              description={gravityProduct.description}
              route={gravityProduct.route}
              linkLabel="view project"
            />
          </Reveal>
          <div className="px-4 py-6 lg:py-8 flex items-center">
            <Placeholder
              label="gravity product — awaiting assets"
              aspectRatio="16/9"
              className="w-full"
            />
          </div>
        </div>

        {/* Gravity Identity — secondary, compact square */}
        <div className="grid grid-cols-1 lg:border-t-0 border-t border-[var(--color-grid-line)]">
          <Reveal className="px-[var(--spacing-page-x)] lg:px-6 py-6 lg:py-8 flex flex-col justify-between gap-6">
            <ProjectText
              number={gravityIdentity.number}
              title={gravityIdentity.title}
              category={gravityIdentity.category}
              description={gravityIdentity.description}
              route={gravityIdentity.route}
              linkLabel="view project"
            />
            <Placeholder
              label="gravity identity — awaiting assets"
              aspectRatio="1/1"
              className="w-full max-w-[280px]"
            />
          </Reveal>
        </div>
      </div>
      )}

      {/* Row 1: Gravity brand book — cover plus the first pages, links to the full book. */}
      <div className="grid-row-line">
        <Reveal className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-6 lg:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(168px,0.85fr)_3fr] gap-6 lg:gap-4 items-start">
            <ProjectText
              number="01"
              title={gravityIdentity.title}
              category={gravityIdentity.category}
              description={gravityIdentity.description}
              route={gravityIdentity.route}
              linkLabel="open the book"
            />
            <div className="grid grid-cols-3 gap-2 lg:gap-2.5 w-full">
              {["cover", "mark", "colour-primary"].map((p) => (
                <a
                  key={p}
                  href={gravityIdentity.route}
                  aria-label="Open the Gravity brand book"
                  className="group block overflow-hidden"
                >
                  <img
                    src={`/images/gravity-brand-book/${p}.png`}
                    alt="Gravity brand book page"
                    className="w-full h-auto border border-[var(--color-border)] lift"
                    loading="lazy"
                  />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/*
        Row 2: Visual Archive + Gravity Carousels — two equal showcase panels.

        Both panels are deliberately given the SAME inner content width, the SAME
        column template and the SAME gap, so the two galleries come out at an
        identical width and start at the same vertical position:

          panel width        720px (50% of a 1440 viewport)
          padding            40px page edge + 24px centre gutter = 656px content
          columns            minmax(168px, 0.85fr) _ 3fr, 16px gap
          -> text column     168px  (floor sized to fit the longest title)
          -> gallery         472px  (both panels)

        The 168px floor is not arbitrary: "carousels" at Manrope 500 / 36px
        measures ~161px, so anything narrower clips the title.

        Gallery heights land at 410px (archive bands, 0.879 x width) and 387px
        (carousel grid, 0.833 x width) — within 6%. That residual gap is
        structural to the two compositions and cannot close without forcing a
        shared aspect ratio.
      */}
      <div className="grid-row-line grid grid-cols-1 lg:grid-cols-2">
        {/* Visual Archive — editorial composition */}
        <Reveal className="lg:border-r lg:border-[var(--color-grid-line)] px-[var(--spacing-page-x)] lg:pl-[var(--spacing-page-x-lg)] lg:pr-6 py-6 lg:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(168px,0.85fr)_3fr] gap-6 lg:gap-4 items-start">
            <ProjectText
              number={SHOW_UNFINISHED_PROJECTS ? visualArchive.number : "02"}
              title={visualArchive.title}
              category={visualArchive.category}
              description={visualArchive.description}
              route={visualArchive.route}
              linkLabel="explore"
            />

            {/*
              Editorial artwork composition — justified bands.
              Each artwork's flex-grow equals its native aspect ratio and its box
              carries that same aspect-ratio, so every piece in a band shares the
              exact same height, fills the row width completely, and is never
              cropped or distorted.
              Band 1 = dominant anchors. Band 2 = supporting pieces at ~half scale.

              Layout is identical to before; ArchiveGallery adds per-artwork
              hover and the lightbox.
            */}
            <ArchiveGallery bands={ARCHIVE_BANDS} />
          </div>
        </Reveal>

        {/* Gravity Carousels — text + 3x2 cover grid, matched to the panel above */}
        <Reveal className="px-[var(--spacing-page-x)] lg:pl-6 lg:pr-[var(--spacing-page-x-lg)] py-6 lg:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(168px,0.85fr)_3fr] gap-6 lg:gap-4 items-start">
            <ProjectText
              number={SHOW_UNFINISHED_PROJECTS ? gravityCarousels.number : "03"}
              title={gravityCarousels.title}
              category={gravityCarousels.category}
              description={gravityCarousels.description}
              route={gravityCarousels.route}
              linkLabel="view project"
            />
            {/*
              3x2 carousel covers — gap matched to the archive bands.
              Dimensions are unchanged. Each cover is a link into the carousel
              experience, with the shared lift interaction on hover/focus and a
              minimal "open" cursor label (fine pointers only).
            */}
            <CursorTarget label="open" className="w-full">
              <div className="grid grid-cols-3 grid-rows-2 gap-2 lg:gap-2.5 w-full">
                {carouselSlides.map((slide, i) => (
                  <a
                    key={slide.src}
                    href={`${gravityCarousels.route}?slide=${i}`}
                    aria-label={`Open Gravity Carousels at slide ${i + 1}`}
                    className="group block overflow-hidden aspect-[4/5] cursor-pointer"
                  >
                    <img
                      src={slide.src}
                      alt={slide.alt}
                      className="w-full h-full object-contain lift"
                      loading="lazy"
                    />
                  </a>
                ))}
              </div>
            </CursorTarget>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
