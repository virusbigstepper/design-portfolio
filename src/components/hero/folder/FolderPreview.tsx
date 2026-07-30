"use client";

import { useState } from "react";
import { MotionConfig, motion, type Variants } from "framer-motion";
import Folder from "./Folder";
import {
  MACOS_FOLDER_BLUE,
  SPRING,
  buildPalette,
} from "./folderTheme";

export interface FolderPreviewProps {
  slots?: React.ReactNode[];
  folderLabel?: string;
  folderColor?: string;
  onOpen?: () => void;
  className?: string;
}

const shellVariants: Variants = {
  closed: { scale: 1, y: 0, z: 0, transition: SPRING },
  open: { scale: 1.08, y: -14, z: 14, transition: SPRING },
};

const labelVariants: Variants = {
  closed: { opacity: 0, transition: { duration: 0.16 } },
  open: { opacity: 1, transition: { duration: 0.2 } },
};

export default function FolderPreview({
  slots,
  folderLabel,
  folderColor = MACOS_FOLDER_BLUE,
  onOpen,
  className,
}: FolderPreviewProps) {
  const [isOpen, setIsOpen] = useState(false);
  const palette = buildPalette(folderColor);
  const interactive = Boolean(onOpen);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={[
          "group inline-flex select-none flex-col items-center outline-none",
          interactive ? "cursor-pointer" : "cursor-default",
          className ?? "",
        ]
          .join(" ")
          .trim()}
        initial={false}
        animate={isOpen ? "open" : "closed"}
        style={{ perspective: 1200 }}
        onPointerEnter={() => setIsOpen(true)}
        onPointerLeave={() => setIsOpen(false)}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setIsOpen(false)}
        tabIndex={0}
        role={interactive ? "button" : "group"}
        aria-label={`${folderLabel ?? "folder"} — ${(slots?.length ?? 0)} ${
          (slots?.length ?? 0) === 1 ? "slot" : "slots"
        }`}
        onClick={onOpen}
        onKeyDown={(event) => {
          if (!onOpen) return;
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            onOpen();
          }
        }}
      >
        <motion.div variants={shellVariants} className="will-change-transform">
          <Folder slots={slots?.slice(0, 3) ?? []} palette={palette} />
        </motion.div>

        {folderLabel ? (
          <div className="relative mt-[18px] flex justify-center">
            <motion.span
              aria-hidden
              variants={labelVariants}
              className="absolute inset-0 -mx-[9px] rounded-[6px]"
              style={{ background: palette.frontMid }}
            />
            <span className="relative px-[3px] text-[13px] font-medium leading-[17px] tracking-[-0.005em] text-slate-700 transition-colors duration-200 group-hover:text-slate-900">
              {folderLabel}
            </span>
          </div>
        ) : null}
      </motion.div>
    </MotionConfig>
  );
}
