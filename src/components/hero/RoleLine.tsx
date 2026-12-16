/**
 * RoleLine
 *
 * The one line that answers "what does this person do and what do they want",
 * directly under the wordmark. It replaced the epigraph in the masthead: the
 * quote is still on the page, but as a sign-off after the work rather than the
 * first thing a recruiter reads.
 *
 * Lowercase, no ornament beyond the site's accent dot. The role is primary;
 * availability is quieter, so the line reads as a statement first and a status
 * second.
 */
export function RoleLine() {
  return (
    <div className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] pb-3 lg:pb-4">
      <p className="type-body flex items-baseline flex-wrap gap-x-2 gap-y-0.5">
        <span
          className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] dot-react translate-y-[-1px]"
          aria-hidden="true"
        />
        <span className="text-[var(--color-text-primary)]">
          product designer
        </span>
        <span className="text-[var(--color-text-secondary)]">
          <span aria-hidden="true" className="hidden sm:inline mr-2">·</span>
          open to product design internships
        </span>
      </p>
    </div>
  );
}
