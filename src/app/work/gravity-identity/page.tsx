import type { Metadata } from "next";
import { GridSection } from "@/components/layout/Grid";
import { WorkPageShell } from "@/components/work/WorkPageShell";
import { Reveal } from "@/components/motion/Reveal";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Gravity Brand Book — Nilesh Ranjan",
  description: "Brand guidelines and visual identity for Gravity.",
};

const project = projects.find((p) => p.id === "gravity-identity")!;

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

      <GridSection>
        <div className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-6 lg:py-10 flex flex-col gap-6 lg:gap-8">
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
    </WorkPageShell>
  );
}
