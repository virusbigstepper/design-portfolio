/**
 * HeroThumb
 *
 * PROPOSAL: one real project above the fold, so a recruiter sees work in the
 * first screen. Desktop only (hidden below lg, mobile is left as is).
 * Swap `src`/`label`/`href` to feature a different piece.
 */
const THUMB = {
  src: "/images/gravity-carousels/c3-1.png",
  alt: "Gravity carousel cover: you will never understand how AI works. relax.",
  label: "carousels",
  href: "/work/gravity-carousels",
};

export function HeroThumb() {
  return (
    <a
      href={THUMB.href}
      className="group hidden lg:flex flex-col gap-2 w-[100px] interactive"
      aria-label={`Open ${THUMB.label}`}
    >
      <img
        src={THUMB.src}
        alt={THUMB.alt}
        className="w-full aspect-[4/5] object-cover lift"
        loading="eager"
      />
      <span className="type-micro text-[var(--color-text-secondary)] link-line w-fit whitespace-nowrap">
        {THUMB.label}
      </span>
      <img
        src="/images/doodles/arrow.png"
        alt=""
        aria-hidden="true"
        className="w-8 h-auto -scale-y-100 rotate-[200deg] -mt-1 ml-6"
      />
    </a>
  );
}
