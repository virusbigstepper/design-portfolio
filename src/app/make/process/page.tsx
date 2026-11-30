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
            <span className="link-line">make stuff / process</span>
          </a>

          <h1 className="type-project-title text-[var(--color-text-primary)]">
            process
          </h1>

          {/* DRAFT intro for Nilesh to rewrite, or delete. */}
          <p className="type-body-sm text-[var(--color-text-secondary)] mt-3 max-w-[380px]">
            graphic designer learning to think like a product designer.
            here&apos;s how i work.
          </p>
        </Reveal>
      </GridSection>

      <GridSection>
        <div className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)]">
          {processSteps.map((step) => (
            <Reveal
              key={step.id}
              className="border-b border-[var(--color-border)] py-12 lg:py-16"
            >
              <p className="type-label text-[var(--color-accent)] tabular-nums">
                {step.id}
              </p>
              <p className="type-body text-[var(--color-text-primary)] max-w-[620px] mt-3">
                {step.title}
              </p>
              <p className="type-body-sm text-[var(--color-text-muted)] mt-1 max-w-[520px]">
                {step.text}
              </p>
            </Reveal>
          ))}
        </div>
      </GridSection>

      <Footer />
    </Grid>
  );
}
