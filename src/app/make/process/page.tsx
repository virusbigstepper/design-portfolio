import type { Metadata } from "next";
import { Grid, GridSection } from "@/components/layout/Grid";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { processSteps } from "@/data/reading";

export const metadata: Metadata = {
  title: "Process — Nilesh Ranjan",
  description: "How I approach design.",
};

export default function ProcessPage() {
  return (
    <Grid>
      <GridSection noBorderTop>
        <Header />
      </GridSection>

      <GridSection>
        <Reveal className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] pt-8 lg:pt-10 pb-10 lg:pb-14">
          <a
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

            <span className="link-line">make stuff / process</span>
          </a>

          <div className="flex items-center gap-3">
            <h1 className="type-project-title text-[var(--color-text-primary)]">
              process
            </h1>
            <img
              src="/images/doodles/asterisk.png"
              alt=""
              aria-hidden="true"
              className="w-7 lg:w-9 h-auto -rotate-12"
            />
          </div>

          {/* DRAFT intro for Nilesh to rewrite, or delete. */}
          <div className="mt-3 max-w-[380px]">
            <p className="type-body-sm text-[var(--color-text-secondary)]">
              graphic designer learning to think like a product designer.
              here&apos;s how i work.
            </p>
            <img
              src="/images/doodles/squiggle.png"
              alt=""
              aria-hidden="true"
              className="w-40 h-auto mt-1"
            />
          </div>
        </Reveal>
      </GridSection>

      <GridSection>
        <div className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)]">
          <Reveal>
            <img
              src="/images/doodles/arrow.png"
              alt=""
              aria-hidden="true"
              className="hidden lg:block w-14 h-auto ml-10 mt-6 rotate-6"
            />
          </Reveal>
          {processSteps.map((step) => (
            <Reveal
              key={step.id}
              className="relative border-b border-[var(--color-border)] py-12 lg:py-16"
            >
              <p className="type-label text-[var(--color-accent)] tabular-nums">
                {step.id}
              </p>
              <p className="type-body text-[var(--color-text-primary)] max-w-[620px] mt-3">
                {step.title}
              </p>
              <p className="type-body-sm text-[var(--color-text-muted)] mt-1 max-w-[520px]">
                {step.text}
                {step.id === "03" && (
                  <img
                    src="/images/doodles/smiley.png"
                    alt=""
                    aria-hidden="true"
                    className="inline-block w-5 h-auto ml-2 align-middle"
                  />
                )}
              </p>
            </Reveal>
          ))}
        </div>
      </GridSection>

      <Footer />
    </Grid>
  );
}
