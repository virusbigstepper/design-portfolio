/**
 * Placeholder
 *
 * A clearly identifiable placeholder for missing project assets.
 * Displays a labeled box that communicates what asset is expected.
 * Easy to spot and replace when real assets become available.
 */

interface PlaceholderProps {
  label: string;
  aspectRatio?: string;
  className?: string;
}

export function Placeholder({
  label,
  aspectRatio = "16/10",
  className = "",
}: PlaceholderProps) {
  return (
    <div
      className={`relative w-full rounded-md border border-dashed border-[var(--color-border)] bg-[var(--color-bg)] flex items-center justify-center overflow-hidden ${className}`}
      style={{ aspectRatio }}
      aria-label={`Placeholder: ${label}`}
    >
      <div className="flex flex-col items-center gap-2 px-4 text-center">
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          className="text-[var(--color-text-muted)]"
          aria-hidden="true"
        >
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M3 16l5-5 4 4 3-3 6 6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" />
        </svg>
        <span className="type-body-sm text-[var(--color-text-muted)] max-w-[200px]">
          {label}
        </span>
      </div>
    </div>
  );
}
