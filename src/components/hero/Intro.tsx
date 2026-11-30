/**
 * Intro
 *
 * A large sans-serif statement explaining the kind of work Nilesh does.
 * Selected words are emphasized using a restrained blue underline.
 *
 * Content is treated as editable — the copy can be changed in one place.
 */

function UnderlinedWord({ children }: { children: React.ReactNode }) {
  return (
    <span className="underline decoration-[var(--color-accent)] decoration-2 underline-offset-4">
      {children}
    </span>
  );
}

export function Intro() {
  return (
    <div>
      <p className="type-body-large text-[var(--color-text-primary)]">
        I&apos;m a design student in Delhi. I design{" "}
        <UnderlinedWord>product UI</UnderlinedWord> and{" "}
        <UnderlinedWord>brand visuals</UnderlinedWord>, and I was a design
        intern at Gravity.
      </p>
      <img
        src="/images/doodles/squiggle.png"
        alt=""
        aria-hidden="true"
        className="w-40 h-auto mt-2"
      />
    </div>
  );
}
