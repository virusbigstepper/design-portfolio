import type { Metadata } from "next";
import { Grid, GridSection } from "@/components/layout/Grid";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { processSteps } from "@/data/reading";
import { SiteLink } from "@/components/ui/SiteLink";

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

            <span className="link-line">make stuff / process</span>
          </SiteLink>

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
              className="hidden lg:block w-14 h-auto ml-[13%] mt-6 -scale-x-100 -rotate-[2deg]"
            />
          </Reveal>
          {processSteps.map((step, i) => (
            <Reveal
              key={step.id}
              className="relative border-b border-[var(--color-border)] py-14 lg:py-24"
            >
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-8">
                <p className="type-index text-[var(--color-accent)] tabular-nums lg:col-span-2">
                  {step.id}
                </p>
                <div
                  className={
                    i % 2 === 1
                      ? "lg:col-start-5 lg:col-span-8"
                      : "lg:col-start-3 lg:col-span-9"
                  }
                >
                  <p className="text-[clamp(2rem,4.6vw,4.75rem)] leading-[0.98] tracking-[-0.035em] text-[var(--color-text-primary)]">
                    {step.title}
                    {step.id === "03" && (
                      <img
                        src="/images/doodles/smiley.png"
                        alt=""
                        aria-hidden="true"
                        className="inline-block w-7 lg:w-10 h-auto ml-3 align-middle rotate-6"
                      />
                    )}
                  </p>
                  <p className="type-body-sm text-[var(--color-text-muted)] mt-5 max-w-[420px]">
                    {step.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </GridSection>

      <Footer />
    </Grid>
  );
}
