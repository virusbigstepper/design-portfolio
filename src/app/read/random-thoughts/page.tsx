import type { Metadata } from "next";
import Image from "next/image";
import { Grid, GridSection } from "@/components/layout/Grid";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { thoughts, THOUGHT_COUNT } from "@/data/thoughts";
import { SiteLink } from "@/components/ui/SiteLink";

export const metadata: Metadata = {
  title: "Random Thoughts — Nilesh Ranjan",
  description:
    "Things that probably didn't need an essay.",
};

export default function RandomThoughtsPage() {
  return (
    <Grid>
      <GridSection noBorderTop>
        <Header />
      </GridSection>

      {/* Intro */}
      <GridSection>
        <Reveal className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] pt-8 lg:pt-10 pb-10 lg:pb-14">
          <SiteLink
            href="/"
            className="group inline-flex items-center gap-2 type-label text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] interactive mb-8"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
              className="link-nudge-back"
            >
              <path
                d="M8.5 3L4.5 7l4 4"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <span className="link-line">read more / random thoughts</span>
          </SiteLink>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <h1 className="type-project-title text-[var(--color-text-primary)]">
                  random thoughts
                </h1>
                <img
                  src="/images/doodles/asterisk.png"
                  alt=""
                  aria-hidden="true"
                  className="w-7 lg:w-9 h-auto -rotate-12"
                />
              </div>

              <p className="type-body-sm text-[var(--color-text-secondary)] mt-3 max-w-[380px]">
                things that probably didn&apos;t need an essay.
              </p>
            </div>

            <p className="type-label text-[var(--color-text-muted)] tabular-nums">
              {String(THOUGHT_COUNT).padStart(3, "0")} thoughts
            </p>
          </div>
        </Reveal>
      </GridSection>

      {/* Thoughts */}
      <GridSection>
        <div className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)]">
          {thoughts.map((thought) => (
            <Reveal
              key={thought.id}
              className="border-b border-[var(--color-border)] py-12 lg:py-20"
            >
              <article
                className={[
                  "grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8",
                  thought.layout === "large" ? "lg:py-10" : "",
                ].join(" ")}
              >
                {/* Index / metadata */}
                <div className="lg:col-span-2">
                  <p className="type-index text-[var(--color-accent)] tabular-nums">
                    {thought.id}
                  </p>

                  {thought.meta && (
                    <p className="type-label text-[var(--color-text-muted)] mt-2">
                      {thought.meta}
                    </p>
                  )}
                </div>

                {/* Thought */}
                <div
                  className={[
                    "lg:col-span-8",
                    thought.layout === "right"
                      ? "lg:col-start-6 lg:col-span-6"
                      : "",
                    thought.layout === "small"
                      ? "lg:col-span-5"
                      : "",
                    thought.layout === "large"
                      ? "lg:col-span-9"
                      : "",
                  ].join(" ")}
                >
                  <div className={thought.cover ? "flex items-center gap-6 lg:gap-8" : undefined}>
                  <p
                    className={
                      thought.layout === "large"
                        ? "text-[clamp(2rem,4vw,4.5rem)] leading-[0.98] tracking-[-0.035em] text-[var(--color-text-primary)]"
                        : thought.bigText
                          ? "text-[clamp(1.5rem,2.4vw,2.25rem)] leading-[1.15] tracking-[-0.02em] text-[var(--color-text-primary)] max-w-[620px]"
                          : "type-body text-[var(--color-text-primary)] max-w-[620px]"
                    }
                  >
                    {thought.accent
                      ? thought.text
                          .split(thought.accent.word)
                          .flatMap((part, i, arr) =>
                            i < arr.length - 1
                              ? [
                                  part,
                                  <span
                                    key={i}
                                    style={{ color: thought.accent!.color }}
                                  >
                                    {thought.accent!.word}
                                  </span>,
                                ]
                              : [part],
                          )
                      : thought.text}
                  </p>
                  {thought.cover && (
                    <a
                      href={thought.cover.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="open one more night on youtube"
                      className="group block shrink-0 w-[88px] lg:w-[104px] rotate-[7deg]"
                    >
                      <Image
                        src={thought.cover.src}
                        alt={thought.cover.alt}
                        width={500}
                        height={454}
                        className="w-full h-auto transition-transform duration-300 ease-out group-hover:-translate-y-2"
                      />
                    </a>
                  )}
                  </div>

                        {thought.image && (
                        <figure className="mt-8 lg:mt-10 w-full max-w-[460px] lg:ml-16">
                            <div className="relative w-full overflow-hidden">
                            <Image
                                src={thought.image}
                                alt="Nilesh's workstation"
                                width={900}
                                height={675}
                                className="w-full h-auto object-cover"
                            />
                            </div>

                            {thought.caption && (
                            <figcaption className="type-label text-[var(--color-text-muted)] mt-3">
                                ↳ {thought.caption}
                            </figcaption>
                            )}
                        </figure>
                        )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </GridSection>

      <Footer />
    </Grid>
  );
}