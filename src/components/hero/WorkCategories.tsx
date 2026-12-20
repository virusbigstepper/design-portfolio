/**
 * WorkCategories
 *
 * Numbered category list:
 * 01 Product Design
 * 02 Branding
 * 03 Graphic Design
 * 04 Experiments
 *
 * Blue numbers, sans-serif labels.
 *
 * Each row is a link to the matching work, not a button: the number stays
 * blue, the label shifts right 4px over --motion-fast (180ms), and a hairline
 * blue underline wipes in. Deliberately not styled as a large button.
 *
 * Targets come from the shared `heroCategories` source, which the selected-work
 * folder also reads, so the two navigation methods can never diverge. The
 * rendering here is unchanged.
 */

import { heroCategories } from "@/data/heroCategories";
import { SiteLink } from "@/components/ui/SiteLink";

export function WorkCategories() {
  return (
    <nav aria-label="Work categories">
      <ul className="flex flex-col gap-2">
        {heroCategories.map((cat) => (
          <li key={cat.number}>
            <SiteLink
              href={cat.route}
              className="group flex items-baseline gap-3 w-fit"
            >
              <span className="type-index text-[var(--color-accent-text)]">
                {cat.number}
              </span>
              <span className="type-body text-[var(--color-text-primary)] label-shift link-line">
                {cat.label}
              </span>
            </SiteLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
