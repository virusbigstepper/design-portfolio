/**
 * ProjectPreview
 *
 * A reusable project card component for general use.
 * The SelectedWork section uses its own bespoke layout,
 * but this component remains available for other contexts
 * (e.g., related projects on case study pages).
 */

import { Placeholder } from "@/components/ui/Placeholder";
import { CursorTarget } from "@/components/motion/CursorTarget";
import type { Project } from "@/data/projects";
import { SiteLink } from "@/components/ui/SiteLink";

interface ProjectPreviewProps {
  project: Project;
  className?: string;
}

export function ProjectPreview({ project, className = "" }: ProjectPreviewProps) {
  return (
    <article className={`flex flex-col gap-3 ${className}`}>
      <span className="type-index text-[var(--color-accent)]">
        {project.number}
      </span>
      <h3 className="type-section-title text-[var(--color-text-primary)] whitespace-pre-line">
        {project.title}
      </h3>
      <p className="type-body-sm text-[var(--color-text-secondary)]">
        {project.description}
      </p>
      {project.hasAssets && project.previewImage ? (
        /*
          Real asset present: subtle editorial image interaction.
          The frame keeps its dimensions and clips the image, which scales to
          1.025 on hover over --motion-medium. A minimal "view" cursor label
          appears on fine pointers only.
        */
        <CursorTarget label="view">
          <SiteLink href={project.route} className="art-plate group block overflow-hidden">
            <img
              src={project.previewImage}
              alt={`${project.title.replace("\n", " ")} preview`}
              className="w-full rounded-sm object-contain lift"
            />
          </SiteLink>
        </CursorTarget>
      ) : (
        <Placeholder
          label={`${project.title.replace("\n", " ")} — awaiting assets`}
        />
      )}
    </article>
  );
}
