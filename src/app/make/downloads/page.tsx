import type { Metadata } from "next";
import { Grid, GridSection } from "@/components/layout/Grid";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Downloads — Nilesh Ranjan",
  description: "Digital products and resources.",
};

/** TODO(nilesh): replace with your real Payhip store URL. */
const PAYHIP_URL = "https://payhip.com/virusdzn";

export default function DownloadsPage() {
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
            <span className="link-line">make stuff / downloads</span>
          </a>

          <h1 className="type-project-title text-[var(--color-text-primary)]">
            downloads
          </h1>

          <p className="type-body-sm text-[var(--color-text-secondary)] mt-3 max-w-[380px]">
            digital products and resources, on payhip.
          </p>
        </Reveal>
      </GridSection>

      <GridSection>
        <Reveal className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-12 lg:py-20">
          <img
            src="/images/doodles/arrow.png"
            alt=""
            aria-hidden="true"
            className="hidden lg:block w-14 h-auto ml-10 mb-6 rotate-6"
          />
          <br />
          <a
            href={PAYHIP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[clamp(2rem,4vw,4.5rem)] leading-[0.98] tracking-[-0.035em] text-[var(--color-text-primary)] hover:text-[var(--color-accent)] link-line inline-block w-fit interactive"
          >
            visit the store ↗
          </a>
        </Reveal>
      </GridSection>

      <Footer />
    </Grid>
  );
}
