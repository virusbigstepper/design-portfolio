import type { Metadata } from "next";
import { GridSection } from "@/components/layout/Grid";
import { WorkPageShell } from "@/components/work/WorkPageShell";
import { Reveal } from "@/components/motion/Reveal";
import { AutoScrollStrip } from "@/components/work/AutoScrollStrip";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Gravity Brand Book — Nilesh Ranjan",
  description: "Brand guidelines and visual identity for Gravity.",
};

const project = projects.find((p) => p.id === "gravity-identity")!;

const PDF_HREF = "/downloads/gravity-brand-book.pdf";

const META = [
  { label: "type", value: "brand guidelines / visual identity" },
  { label: "role", value: "brand design" },
  { label: "client", value: "gravity" },
  { label: "year", value: "2026" },
];

const SPREADS = [
  { src: "/images/gravity-brand-book/cover.png", caption: "cover", width: 1921, height: 1080 },
  { src: "/images/gravity-brand-book/mark.png", caption: "the mark", width: 1921, height: 1081 },
  { src: "/images/gravity-brand-book/clearspace.png", caption: "clearspace", width: 1921, height: 1081 },
  { src: "/images/gravity-brand-book/colour-primary.png", caption: "colour — primary", width: 1921, height: 1081 },
  { src: "/images/gravity-brand-book/colour-secondary.png", caption: "colour — secondary", width: 1921, height: 1081 },
  { src: "/images/gravity-brand-book/typography.png", caption: "typography", width: 1920, height: 1081 },
];

export default function GravityIdentityPage() {
  return (
    <WorkPageShell
      number={project.number}
      title={project.title}
      category={project.category}
      description={project.description}
    >
      <GridSection>
        <Reveal className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-5 lg:py-6">
          <dl className="flex flex-wrap gap-x-8 gap-y-3">
            {META.map((item) => (
              <div key={item.label} className="flex flex-col gap-0.5">
                <dt className="type-label text-[var(--color-text-muted)]">
                  {item.label}
                </dt>
                <dd className="type-body-sm text-[var(--color-text-primary)]">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </GridSection>

      {/* Mobile: vertical stack (unchanged). */}
      <GridSection className="lg:hidden">
        <div className="px-[var(--spacing-page-x)] py-6 flex flex-col gap-6">
          {SPREADS.map((spread, i) => (
            <Reveal key={spread.src}>
              <figure>
                <img
                  src={spread.src}
                  alt={`Gravity brand book — ${spread.caption}`}
                  width={spread.width}
                  height={spread.height}
                  className="w-full h-auto border border-[var(--color-border)]"
                  loading={i < 2 ? "eager" : "lazy"}
                />
                <figcaption className="type-label text-[var(--color-text-muted)] mt-2">
                  {spread.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </GridSection>

      {/* Desktop: horizontal scroll-snap strip of spreads. */}
      <GridSection className="hidden lg:block">
        <div className="py-10">
          <div className="px-[var(--spacing-page-x-lg)] pb-3 flex items-baseline justify-between">
            <span className="type-label text-[var(--color-text-muted)]">
              selected spreads
            </span>
            <span className="type-label text-[var(--color-text-muted)]">
              scroll sideways →
            </span>
          </div>
          <AutoScrollStrip className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-px-[var(--spacing-page-x-lg)] pb-2">
            {SPREADS.map((spread, i) => (
              <figure
                  key={spread.src}
                  className={`snap-start shrink-0${
                    i === 0 ? " ml-[var(--spacing-page-x-lg)]" : ""
                  }${
                    i === SPREADS.length - 1
                      ? " mr-[var(--spacing-page-x-lg)]"
                      : ""
                  }`}
                >
                <img
                  src={spread.src}
                  alt={`Gravity brand book — ${spread.caption}`}
                  width={spread.width}
                  height={spread.height}
                  className="h-[56vh] w-auto border border-[var(--color-border)]"
                  loading={i < 2 ? "eager" : "lazy"}
                />
                <figcaption className="type-label text-[var(--color-text-muted)] mt-2">
                  {spread.caption}
                </figcaption>
              </figure>
            ))}
          </AutoScrollStrip>
        </div>
      </GridSection>

      <GridSection>
        <Reveal className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-12 lg:py-16">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-20 items-start">
            <a
              href={PDF_HREF}
              download
              className="group block interactive max-w-[420px] w-full"
            >
            <img
              src="/images/gravity-brand-book/cover.png"
              alt="Gravity brand book cover"
              width={1921}
              height={1080}
              className="w-full h-auto transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:-rotate-[0.8deg]"
              loading="lazy"
            />
              <div className="flex items-baseline justify-between gap-4 mt-3">
                <span className="text-[clamp(1.125rem,1.6vw,1.5rem)] leading-[1.1] tracking-[-0.02em] text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] link-line">
                  the full brand book
                </span>
                <span className="type-label text-[var(--color-text-secondary)]">
                  pdf · 1 mb
                </span>
              </div>
            </a>

            <div className="max-w-[420px] lg:pt-1">
              <span className="type-label text-[var(--color-text-muted)]">
                the process
              </span>
              <p className="type-body text-[var(--color-text-secondary)] mt-3">
                This book came out of my first design internship at Gravity,
                my first time owning a brand end to end. I designed the logo
                first, then used the existing design system to build out the
                rest of the identity and sharpen Gravity&apos;s overall
                presence. The goal was simple: minimal and instantly
                recognizable. I studied a range of branding documents to
                understand how these files are structured, and spent hours on
                Pinterest and Behance learning how established designers
                approach identity systems. That research shaped every page of
                this book.
              </p>
            </div>
          </div>
        </Reveal>
      </GridSection>
    </WorkPageShell>
  );
}
