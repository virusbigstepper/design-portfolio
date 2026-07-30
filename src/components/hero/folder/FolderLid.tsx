"use client";

import { motion, type Variants } from "framer-motion";
import { FOLDER, LID_HEIGHT, SPRING, type FolderPalette } from "./folderTheme";

export interface FolderLidProps {
  palette: FolderPalette;
}


const lidVariants: Variants = {
  closed: {
    rotateX: 0,
    height: LID_HEIGHT,
    transition: SPRING,
  },
  open: {
    rotateX: -18,
    height: LID_HEIGHT - FOLDER.lidDrop - 10,
    transition: { ...SPRING, delay: 0.03 },
  },
};

export default function FolderLid({ palette }: FolderLidProps) {
  return (
    <motion.div
      variants={lidVariants}
      className="absolute inset-x-0 bottom-0"
      style={{
        height: LID_HEIGHT,
        borderRadius: "11px 11px 20px 20px",
        transformOrigin: "50% 100%",
        background: `linear-gradient(to bottom, ${palette.frontTop} 0%, ${palette.frontMid} 42%, ${palette.frontBottom} 100%)`,
        boxShadow: [
          // Contact shadow cast upward onto the emerging cards.
          `0 -9px 16px -6px ${palette.contactShade}`,
          // The folder's own weight below.
          `0 14px 24px -10px ${palette.dropShadow}`,
          // Crisp inner top edge + a little depth at the base.
          `inset 0 1px 0 0 ${palette.frontEdge}`,
          `inset 0 -14px 20px -12px ${palette.frontInnerShade}`,
        ].join(", "),
      }}
    >
      {/* Hairline outline, drawn separately so it survives the gradient */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          borderRadius: "11px 11px 20px 20px",
          boxShadow: `inset 0 0 0 1px ${palette.frontStroke}`,
        }}
      />
      {/* Glossy sheen falling off across the upper third */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[40%]"
        style={{
          borderRadius: "11px 11px 0 0",
          background:
            "linear-gradient(to bottom, rgb(255 255 255 / 0.34), rgb(255 255 255 / 0.06) 60%, rgb(255 255 255 / 0))",
        }}
      />
      {/* Brightest point of the top edge, centred and fading to the corners */}
      <div
        className="pointer-events-none absolute inset-x-[10px] top-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, rgb(255 255 255 / 0.8) 22%, rgb(255 255 255 / 0.8) 78%, transparent)",
        }}
      />
    </motion.div>
  );
}
