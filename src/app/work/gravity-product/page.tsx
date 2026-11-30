import type { Metadata } from "next";
import { GridSection } from "@/components/layout/Grid";
import { WorkPageShell } from "@/components/work/WorkPageShell";
import { Placeholder } from "@/components/ui/Placeholder";
import { Reveal } from "@/components/motion/Reveal";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  robots: { index: false },
  title: "Gravity Product — Nilesh Ranjan",
  description:
    "Designing and improving the experience of building and managing AI agents.",
};

const project = projects.find((p) => p.id === "gravity-product")!;

export default function GravityProductPage() {
  return (
    <WorkPageShell
      number={project.number}
      title={project.title}
      category={project.category}
      description={project.description}
    >
      <GridSection>
        <Reveal className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-6 lg:py-8">
          <div className="flex items-center gap-2 mb-6">
            <span
              className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]"
              aria-hidden="true"
            />
            <p className="type-label text-[var(--color-text-secondary)]">
              case study in progress
            </p>
          </div>
          <Placeholder
            label="gravity product — awaiting assets"
            aspectRatio="16/9"
            className="w-full"
          />
        </Reveal>
      </GridSection>
    </WorkPageShell>
  );
}
