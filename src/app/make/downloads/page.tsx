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

            <span className="link-line">make stuff / downloads</span>
          </a>

          <h1 className="type-project-title text-[var(--color-text-primary)]">
            downloads
          </h1>

          <p className="type-body-sm text-[var(--color-text-secondary)] mt-3 max-w-[380px]">
            twitter/x header packs, on payhip.
          </p>
        </Reveal>
      </GridSection>

      <GridSection>
        <Reveal className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-12 lg:py-20">
          <a
            href={PAYHIP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group block w-fit interactive"
          >
            <img
              src="/images/payhip-store.png"
              alt="the virus payhip store"
              className="w-full max-w-[460px] h-auto lift"
              loading="lazy"
            />
            <span className="inline-block mt-4 text-[clamp(2rem,4vw,4.5rem)] leading-[0.98] tracking-[-0.035em] text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] link-line w-fit">
              visit the store ↗
            </span>
          </a>
        </Reveal>
      </GridSection>

      <Footer />
    </Grid>
  );
}
