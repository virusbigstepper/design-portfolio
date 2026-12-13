/**
 * Epigraph — a book quote set directly under the wordmark.
 *
 * Lives inside the wordmark's grid row, so it belongs to the masthead rather
 * than to a section of its own. Sized as a caption to the name, not a second
 * headline: 13px desktop, 12px mobile, credit a step smaller again.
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
      <figure className="max-w-[42rem]">
        <blockquote className="quote-serif text-[0.75rem] lg:text-[0.8125rem] leading-[1.6] text-[var(--color-text-primary)]">
          {QUOTE}
        </blockquote>
        <figcaption className="quote-serif mt-1 text-[0.625rem] lg:text-[0.6875rem] leading-[1.4]">
          <Credit />
        </figcaption>
      </figure>
    </div>
  );
}
