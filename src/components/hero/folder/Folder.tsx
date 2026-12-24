"use client";

import { useId } from "react";
import FolderLid from "./FolderLid";
import ProjectPreview from "./ProjectPreview";
import {
  BACK_SHEET_PATH,
  FOLDER,
  type FolderPalette,
} from "./folderTheme";

export interface FolderProps {
  slots: React.ReactNode[];
  palette: FolderPalette;
  /** Cards rise out of the pocket (hover). They stay inside the folder's width. */
  peek?: boolean;
}

/**
 * The folder body: back sheet (with the raised Finder tab) → cards → front
 * panel. Stacking order is what sells the illusion, so the three layers are
 * explicitly z-indexed rather than left to document order.
 *
 * `perspective` lives on the inner box so <FolderLid>'s rotateX gets
 * foreshortening. We deliberately avoid `transform-style: preserve-3d` —
 * flattening keeps the lid painted above the cards by z-index no matter how far
 * it tips toward the viewer.
 */
export default function Folder({ slots, palette, peek = false }: FolderProps) {
  // Namespaced so multiple folders on one page don't share gradient defs.
  const uid = useId().replace(/:/g, "");
  const backFill = `back-${uid}`;
  const tabSheen = `sheen-${uid}`;

  return (
    <div
      className="relative"
      style={{
        width: FOLDER.width,
        height: FOLDER.height + FOLDER.headroom,
      }}
    >
      {/* The folder sits at the bottom. The space above is transparent headroom
          that still belongs to the hover region, so raised cards can't cause the
          pointer to leave and flip-flop the animation. */}
      <div
        className="absolute inset-x-0 bottom-0"
        style={{ height: FOLDER.height, perspective: 1200 }}
      >
        {/* Ground shadow — under everything, grounds the folder */}
        <div
          className="pointer-events-none absolute left-1/2 h-[22px] w-[76%] -translate-x-1/2 rounded-[50%] blur-[12px]"
          style={{ bottom: -9, background: palette.groundShadow }}
        />

        {/* Layer 1 — back sheet, including the raised tab */}
        <svg
          className="absolute inset-0 z-0"
          width={FOLDER.width}
          height={FOLDER.height}
          viewBox={`0 0 ${FOLDER.width} ${FOLDER.height}`}
          fill="none"
          aria-hidden
        >
          <defs>
            <linearGradient id={backFill} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={palette.backTop} />
              <stop offset="100%" stopColor={palette.backBottom} />
            </linearGradient>
            <linearGradient id={tabSheen} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={palette.tabSheen} stopOpacity="0.9" />
              <stop offset="85%" stopColor={palette.tabSheen} stopOpacity="0" />
            </linearGradient>
          </defs>

          <path
            d={BACK_SHEET_PATH}
            fill={`url(#${backFill})`}
            stroke={palette.backStroke}
            strokeWidth="1"
          />
          {/* Highlight riding the tab's top edge into the S-curve */}
          <path
            d="M 10 2.5 L 114 2.5 C 126 2.5 129 7.5 133 16.5"
            stroke={`url(#${tabSheen})`}
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        </svg>

        {/* Layer 2 — the slots, sandwiched between the two sheets */}
        <div className="absolute inset-0 z-10">
          <ProjectPreview slots={slots} peek={peek} />
        </div>

        {/* Layer 3 — front panel, conceals the cards at rest */}
        <div className="absolute inset-0 z-20">
          <FolderLid palette={palette} />
        </div>
      </div>
    </div>
  );
}
