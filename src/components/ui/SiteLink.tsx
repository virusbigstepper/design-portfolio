import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

/**
 * SiteLink
 *
 * Every in-site navigation goes through this instead of a plain <a>, so a
 * click is a client-side route change rather than a full document load.
 *
 * Why it matters: a full document load tears the whole app down, including
 * the single shared <audio> element that AudioProvider creates once above the
 * route outlet. That is what made the music stop as soon as a visitor moved
 * from one page to another. A client-side change keeps the root layout — and
 * with it the audio element and its playback state — mounted, so the track
 * keeps playing wherever the visitor goes, and the footer player, header
 * control and corner CD stay in sync with it.
 *
 * A plain <a> is still the right element for anything that is not an app
 * route:
 *   - other sites and schemes (https:, mailto:, tel:)
 *   - files served from /public (resume PDF, brand book PDF)
 *   - same-page hash jumps (#selected-work)
 * The router has no route for those, so the browser keeps handling them.
 *
 * Rendering and behaviour of the link itself are untouched: this only swaps
 * which element handles the click.
 */

const FILE_EXTENSION =
  /\.(pdf|png|jpe?g|webp|avif|gif|svg|ico|mp4|mov|webm|mp3|wav|zip)$/i;

/** True only for paths that Next's router owns. */
function isAppRoute(href: string): boolean {
  if (!href.startsWith("/")) return false; // https:, mailto:, tel:, #hash
  if (href.startsWith("//")) return false; // protocol-relative external
  const path = href.split(/[?#]/, 1)[0];
  return !FILE_EXTENSION.test(path);
}

interface SiteLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
}

export function SiteLink({ href, children, ...rest }: SiteLinkProps) {
  if (!isAppRoute(href)) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
