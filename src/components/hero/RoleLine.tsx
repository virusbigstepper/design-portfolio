/**
 * RoleLine
 *
 * The one line that answers "what does this person do and what do they want",
 * directly under the wordmark. It replaced the epigraph in the masthead: the
 * quote is still on the page, but as a sign-off after the work rather than the
 * first thing a recruiter reads.
 *
 * Lowercase, no ornament beyond the site's accent dot. It used to open with
 * "product designer", which repeated the header label word for word, so the
 * line is now only the recruiting signal: the one thing a visitor cannot get
 * from the header.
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
          open to product design internships
        </span>
      </p>
    </div>
  );
}
