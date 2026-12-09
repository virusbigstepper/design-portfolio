"use client";

import { useCallback, useEffect, useState } from "react";
import FolderPreview from "./folder/FolderPreview";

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

  const slots = [
    <img key="1" src="/images/visual-archive/frank.png" alt="" className="block w-full h-full object-cover object-top" />,
    <img key="2" src="/images/visual-archive/B2-Cover.png" alt="" className="block w-full h-full object-cover object-top" />,
    <img key="3" src="/images/visual-archive/click-that.png" alt="" className="block w-full h-full object-cover object-top" />,
  ];

  return (
    <div className="group relative flex flex-col items-center gap-32">
      <FolderPreview
        slots={slots}
        onOpen={goToSelectedWork}
        className="flex w-[var(--hero-folder-w)] h-[var(--hero-folder-h)]"
      />

      <div className="group/label relative z-10 mt-[calc(10.625rem-var(--hero-folder-h))] flex items-center gap-2">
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