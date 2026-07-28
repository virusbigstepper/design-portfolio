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
        I design products, brands and visual experiences that are{" "}
        <UnderlinedWord>minimal</UnderlinedWord>,{" "}
        <UnderlinedWord>intentional</UnderlinedWord> and impactful.
      </p>
    </div>
  );
}
