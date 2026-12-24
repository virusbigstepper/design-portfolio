"use client";

import { motion, type Variants } from "framer-motion";
import { FOLDER, CARD_TARGETS, PEEK_TARGETS, SPRING } from "./folderTheme";

export interface ProjectPreviewProps {
  /** Up to 3 arbitrary items to render in the fan. */
  slots: React.ReactNode[];
  /** Rise out of the pocket so the tops show above the front panel. */
  peek?: boolean;
}

const previewVariants: Variants = {
  closed: {
    transition: {
      ...SPRING,
      staggerChildren: 0.045,
      staggerDirection: -1,
    },
  },
  open: {
    transition: {
      ...SPRING,
      delayChildren: 0.0,
      staggerChildren: 0.03,
    },
  },
  peek: {
    transition: {
      ...SPRING,
      staggerChildren: 0.035,
    },
  },
};

const cardVariants: Variants = {
  closed: {
    x: 0,
    y: FOLDER.cardRestY,
    rotate: 0,
    scale: 0.95,
    transition: SPRING,
  },
  peek: (index: number) => ({
    x: PEEK_TARGETS[index].x,
    y: PEEK_TARGETS[index].y,
    rotate: PEEK_TARGETS[index].rotate,
    scale: 1,
    transition: SPRING,
  }),
  open: (index: number) => ({
    x: CARD_TARGETS[index].x,
    y: CARD_TARGETS[index].y,
    rotate: CARD_TARGETS[index].rotate,
    scale: index === 1 ? 1.04 : 1,
    transition: SPRING,
  }),
};

export default function ProjectPreview({ slots, peek = false }: ProjectPreviewProps) {
  return (
    /* Clipped to the folder's own width: the cards can never overhang the
       folder's left or right edge, whatever they are doing. */
    <motion.div
      variants={previewVariants}
      initial={false}
      animate={peek ? "peek" : "closed"}
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0"
      style={{ height: FOLDER.height, overflow: "hidden" }}
    >
      {slots.slice(0, 3).map((slot, index) => (
        <motion.article
          key={index}
          custom={index}
          variants={cardVariants}
          className="absolute left-1/2 -translate-x-1/2 flex flex-col"
          style={{
            top: FOLDER.cardTop,
            width: FOLDER.cardWidth,
            height: FOLDER.cardHeight,
            transformOrigin: "50% 100%",
            /* the hairline keeps a white poster from dissolving into a pale
               neighbour; it reads as the edge of a physical sheet */
            outline: "1px solid rgb(16 34 56 / 0.16)",
            outlineOffset: "-1px",
            boxShadow:
              "0 16px 28px -8px rgb(16 34 56 / 0.34), 0 4px 8px -2px rgb(16 34 56 / 0.20)",
          }}
        >
          {slot}
        </motion.article>
      ))}
    </motion.div>
  );
}
