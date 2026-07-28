/**
 * Editorial Grid
 *
 * A visible thin-line grid that structures the homepage.
 * The grid is an intentional visual element — not just layout utility.
 * Uses subtle neutral lines to reinforce the desktop/interface aesthetic.
 */

interface GridProps {
  children: React.ReactNode;
  className?: string;
}

export function Grid({ children, className = "" }: GridProps) {
  return (
    <div className={`relative w-full ${className}`}>
      {/* Vertical grid lines overlay */}
      <div
        className="pointer-events-none absolute inset-0 editorial-grid-bg"
        aria-hidden="true"
      />
      {/* Content */}
      <div className="relative">{children}</div>
    </div>
  );
}

/**
 * GridSection — a horizontal row within the editorial grid,
 * separated by visible horizontal grid lines.
 */
interface GridSectionProps {
  children: React.ReactNode;
  className?: string;
  noBorderTop?: boolean;
}

export function GridSection({
  children,
  className = "",
  noBorderTop = false,
}: GridSectionProps) {
  return (
    <section
      className={`${!noBorderTop ? "grid-row-line" : ""} ${className}`}
    >
      {children}
    </section>
  );
}
