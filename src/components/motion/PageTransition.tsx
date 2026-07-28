"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * PageTransition
 *
 * Restrained route entrance: the incoming content fades up ~8px over
 * --motion-page (380ms). Keying the wrapper on the pathname restarts the
 * animation on every navigation.
 *
 * Intentionally entrance-only. An exit animation would require holding the
 * outgoing route in the tree, which makes navigation feel slower — the
 * opposite of the goal.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="page-enter">
      {children}
    </div>
  );
}
