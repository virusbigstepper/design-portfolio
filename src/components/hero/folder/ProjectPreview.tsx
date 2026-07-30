"use client";

import { motion, type Variants } from "framer-motion";
import { FOLDER, CARD_TARGETS, SPRING } from "./folderTheme";

export interface ProjectPreviewProps {
  /** Up to 3 arbitrary items to render in the fan. */
  slots: React.ReactNode[];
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
      delayChildren: 0.06,
      staggerChildren: 0.075,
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
  open: (index: number) => ({
    x: CARD_TARGETS[index].x,
    y: CARD_TARGETS[index].y,
    rotate: CARD_TARGETS[index].rotate,
    scale: index === 1 ? 1.04 : 1,
    transition: SPRING,
  }),
};

export default function ProjectPreview({ slots }: ProjectPreviewProps) {
  return (
    <motion.div
      variants={previewVariants}
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0"
      style={{ height: FOLDER.height }}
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
