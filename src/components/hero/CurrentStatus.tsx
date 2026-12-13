/**
 * CurrentStatus
 *
 * Small contextual block showing current work situation.
 * Provides context without competing with the hero.
 *
 * "currently •"
 * Graphic Design Intern
 * @ Gravity.fast
 * building, learning and creating every day.
 *
 * The tools cluster beneath is quieter still — a small piece of personal
 * metadata, not a new section.
 */

import { ToolsCluster } from "@/components/hero/ToolsCluster";

export function CurrentStatus() {
  return (
    <div className="flex flex-col gap-1">
      <div className="group flex items-center gap-1.5 w-fit">
        <span className="type-label text-[var(--color-text-secondary)]">
          previously
        </span>
        <span
          className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] dot-react"
          aria-hidden="true"
        />
      </div>
      <div className="mt-[var(--hero-status-gap)]">
        <p className="type-body font-medium text-[var(--color-text-primary)]">
          Design Intern
        </p>
        <p className="type-body text-[var(--color-accent-text)]">
          @ Gravity.fast
        </p>
        <p className="type-body-sm text-[var(--color-text-secondary)]">
          jul - nov 2026
        </p>
      </div>
      <p className="type-body-sm font-medium text-[var(--color-text-primary)] mt-[var(--hero-status-gap)]">
        open to product design internships.
      </p>
      <div className="mt-[var(--hero-status-gap)]">
        <ToolsCluster />
      </div>
    </div>
  );
}
