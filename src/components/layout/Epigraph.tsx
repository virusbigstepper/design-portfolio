/**
 * Epigraph — a book quote set directly under the wordmark.
 *
 * Lives inside the wordmark's grid row, so it belongs to the masthead rather
 * than to a section of its own. Sized as a caption to the name, not a second
 * headline: it rides the same vw curve as the name (--text-epigraph) so it
 * stays at roughly 8% of the name's size on any width, floored at 12px and
 * capped at 17px, with the credit a step smaller again.
 *
 * The serif is the only serif on the site and is used for this quote alone;
 * every piece of interface text stays Manrope / Space Grotesk. The Japanese
 * title glyphs are subset to the five characters actually used so the credit
 * keeps its original form without shipping a full CJK family.
 */

const QUOTE =
  'What is the meaning of "strength"? It\'s to have a mind that does not sway, while continuing to move forward and charge.';

function Credit() {
  return (
    <span className="text-[var(--color-text-secondary)]">
      Takehiko Inoue,{" "}
      <span className="text-[var(--color-accent-text)]">
        <span className="quote-jp">バガボンド</span> 36 [Vagabond 36]
      </span>
    </span>
  );
}

export function Epigraph() {
  return (
    <div className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] pb-3 lg:pb-4">
      {/* The size sits on the figure so the em-based measure below it resolves
          against the quote's own size, not the page default: 51.7em is the old
          672px measure at 13px, so the line breaks stay as they are at every
          viewport while the block grows with the type. */}
      <figure className="type-epigraph max-w-[42rem] lg:max-w-[51.7em]">
        <blockquote className="quote-serif leading-[1.6] text-[var(--color-text-primary)]">
          {QUOTE}
        </blockquote>
        <figcaption className="quote-serif type-epigraph-credit mt-1 leading-[1.4]">
          <Credit />
        </figcaption>
      </figure>
    </div>
  );
}
