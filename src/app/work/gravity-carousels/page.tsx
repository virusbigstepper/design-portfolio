import type { Metadata } from "next";
import { GridSection } from "@/components/layout/Grid";
import { WorkPageShell } from "@/components/work/WorkPageShell";
import { CarouselExperience } from "@/components/work/CarouselExperience";
import { Reveal } from "@/components/motion/Reveal";
import { projects } from "@/data/projects";
import { carouselSets } from "@/data/archive";
import { SiteLink } from "@/components/ui/SiteLink";

export const metadata: Metadata = {
  title: "Carousels — Nilesh Ranjan",
  description: "Social media carousels designed for Gravity.fast.",
};

const project = projects.find((p) => p.id === "gravity-carousels")!;

/** type / role / year — concise metadata, not a case study. */
const META = [
  { label: "type", value: "social / graphic design" },
  { label: "role", value: "graphic design" },
  { label: "year", value: "2026" },
];

export default async function GravityCarouselsPage({
  searchParams,
}: {
  searchParams: Promise<{ set?: string; slide?: string }>;
}) {
  // Deep link support:
  // - new: /work/gravity-carousels?set=founders-lying&slide=2
  // - legacy: /work/gravity-carousels?slide=N — the homepage cover grid still
  //   links with a flat index into the old 6-slide interleave (one cover per
  //   set, two rows), so it's mapped back to (set, slide) here rather than
  //   changing that grid.
  const { set, slide } = await searchParams;
  const parsedSlide = Number.parseInt(slide ?? "", 10);

  let initialSet = 0;
  let initialSlide = 0;

  if (set) {
    const found = carouselSets.findIndex((s) => s.id === set);
    initialSet = found === -1 ? 0 : found;
    initialSlide = Number.isNaN(parsedSlide) ? 0 : parsedSlide;
  } else if (!Number.isNaN(parsedSlide)) {
    // Legacy flat index: covers alternate set 0/1/2, two rows deep.
    initialSet = parsedSlide % carouselSets.length;
    initialSlide = Math.floor(parsedSlide / carouselSets.length);
  }

  return (
    <WorkPageShell
      number={project.number}
      title={project.title}
      category={project.category}
      description={project.description}
    >
      {/* Compact metadata row — concise, not a case-study intro. */}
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

      <GridSection>
        <Reveal className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-6 lg:py-8">
          <CarouselExperience initialSet={initialSet} initialSlide={initialSlide} />
        </Reveal>
      </GridSection>

      {/* End of project — restrained, existing ordering. */}
      <GridSection>
        <div className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-6 lg:py-8 flex items-center justify-between gap-4">
          <SiteLink
            href="/#selected-work"
            className="group flex items-center gap-2 type-label text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] interactive"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M8.5 3L4.5 7l4 4" stroke="currentColor" strokeWidth="1.2"
                    strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <span className="link-line">back to selected work</span>
          </SiteLink>

          <SiteLink
            href="/archive"
            className="group flex items-center gap-2 type-label text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] interactive"
          >
            <span className="link-line">next project — visual archive</span>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"
                 className="link-nudge">
              <path d="M5.5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2"
                    strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </SiteLink>
        </div>
      </GridSection>
    </WorkPageShell>
  );
}
