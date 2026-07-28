"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * DesktopFolder
 *
 * The playful entry point into Selected Work, alongside the straightforward
 * 01-04 list on the right. The folder graphic itself is untouched: same
 * silhouette, same layered panels, same colours, same size tokens.
 *
 * Idle: the folder, its blue dot, and "selected work" label — nothing else.
 *
 * Hover / focus: the whole folder lifts slightly and its rear layers (tab,
 * body) separate upward from the front face, and the shadow deepens a touch —
 * as if it's just beginning to open. No sheets, no cards, no preview of the
 * four categories; that job already belongs to the 01-04 list.
 *
 * Activate (click, tap, Enter/Space): smoothly scrolls to the existing
 * Selected Work section. Reduced motion jumps instead of animating.
 */
export function DesktopFolder() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const goToSelectedWork = useCallback(() => {
    document.getElementById("selected-work")?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "start",
    });
  }, [reduced]);

  return (
    <div className="folder-shell group relative flex flex-col items-center gap-3">
      {/* Folder icon — layered panels with subtle depth. Size comes from the
          hero tokens so it compresses with the rest of the composition on
          shorter viewports. Geometry and colours are unchanged; all inner
          layers are percentage-based so they scale with it. */}
      <button
        type="button"
        onClick={goToSelectedWork}
        className="relative z-10 cursor-pointer select-none folder-lift w-[var(--hero-folder-w)] h-[var(--hero-folder-h)]"
        aria-label="Go to selected work"
      >
        {/* Back panel (shadow/depth layer) */}
        <div
          className="absolute top-1 left-1 right-0 bottom-0 rounded-lg folder-layer-back"
          style={{ backgroundColor: "#4BA3C3", opacity: 0.3 }}
          aria-hidden="true"
        />

        {/* Folder tab */}
        <div
          className="absolute top-0 left-3 lg:left-4 h-[18%] rounded-t-md folder-layer-tab"
          style={{
            width: "38%",
            backgroundColor: "#6CB8D6",
          }}
          aria-hidden="true"
        />

        {/* Folder body (back) */}
        <div
          className="absolute top-[12%] inset-x-0 bottom-0 rounded-xl folder-layer-body"
          style={{
            backgroundColor: "#6CB8D6",
            boxShadow: "var(--folder-body-shadow)",
          }}
          aria-hidden="true"
        />

        {/* Folder body (front flap) */}
        <div
          className="absolute top-[22%] inset-x-0 bottom-0 rounded-xl folder-layer-flap"
          style={{
            background: "linear-gradient(180deg, #8DD4ED 0%, #74C5E2 100%)",
            boxShadow: "var(--folder-flap-shadow)",
          }}
          aria-hidden="true"
        />

        {/* Subtle inner highlight line */}
        <div
          className="absolute top-[24%] left-3 right-3 h-px folder-layer-flap"
          style={{ backgroundColor: "rgba(255,255,255,0.4)" }}
          aria-hidden="true"
        />
      </button>

      {/* Label — its own group so hovering the label alone reacts the dot. */}
      <div className="group/label relative z-10 flex items-center gap-2">
        <span
          className="inline-block w-2 h-2 rounded-full bg-[var(--color-accent)] dot-react group-hover/label:scale-[1.3]"
          aria-hidden="true"
        />
        <span className="type-body text-[var(--color-text-primary)] label-shift">
          selected work
        </span>
      </div>
    </div>
  );
}
