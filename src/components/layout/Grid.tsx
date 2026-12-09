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
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      {/* Faint background decor (mock) — scattered instances */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        {[
          { src: "trio", png: true, top: "64px", left: "-2%", width: "22%", minWidth: 200, rotate: -10, opacity: 0.2 },
          { src: "floral", png: true, top: "16%", right: "-6%", width: "30%", minWidth: 260, rotate: 20, flip: true, opacity: 0.2 },
          { src: "floral", png: true, top: "46%", left: "-6%", width: "30%", minWidth: 260, rotate: -20, opacity: 0.2 },
          { src: "floral", png: true, top: "46%", right: "-6%", width: "30%", minWidth: 260, rotate: 20, opacity: 0.2 },
          { src: "floral", png: true, top: "86%", right: "-6%", width: "24%", minWidth: 260, rotate: 20, opacity: 0.2 },
        ].map((d, i) => (
          <img
            key={i}
            src={`/images/decor/${d.src}.${d.png ? "png" : "jpg"}`}
            alt=""
            style={{
              position: "absolute",
              top: d.top,
              left: "left" in d ? d.left : undefined,
              right: "right" in d ? d.right : undefined,
              width: d.width,
              minWidth: d.minWidth,
              opacity: d.opacity,
              transform: `rotate(${d.rotate}deg)${d.flip ? " scaleX(-1)" : ""}`,
              mixBlendMode: d.png ? undefined : ("multiply" as const),
            }}
          />
        ))}
      </div>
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
