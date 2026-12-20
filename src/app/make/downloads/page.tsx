import type { Metadata } from "next";
import { Grid, GridSection } from "@/components/layout/Grid";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { SiteLink } from "@/components/ui/SiteLink";

export const metadata: Metadata = {
  title: "Downloads — Nilesh Ranjan",
  description: "Digital products and resources.",
};

const PAYHIP_URL = "https://payhip.com/virusdzn";

const PRODUCTS = [
  { id: "g6nxD", name: "choso header", price: "$10", image: "/images/downloads/g6nxD.jpg" },
  { id: "MhEod", name: "ye header", price: "$10", image: "/images/downloads/MhEod.jpg" },
  { id: "O5A9U", name: "elden ring header", price: "$10", image: "/images/downloads/O5A9U.jpg" },
  { id: "To7dK", name: "monster header", price: "$15", image: "/images/downloads/To7dK.jpg" },
  { id: "T3XI2", name: "20th century boys header", price: "$15", image: "/images/downloads/T3XI2.jpg" },
  { id: "5ZHNf", name: "vagabond header", price: "$15", image: "/images/downloads/5ZHNf.jpg" },
  { id: "JIqgE", name: "initial - d header", price: "$15", image: "/images/downloads/JIqgE.jpg" },
  { id: "l2bVv", name: "attack on titan header", price: "$15", image: "/images/downloads/l2bVv.jpg" },
  { id: "p2MiG", name: "cyberpunk header", price: "$15", image: "/images/downloads/p2MiG.jpg" },
  { id: "VfdHx", name: "evangelion header", price: "$15", image: "/images/downloads/VfdHx.jpg" },
  { id: "a96Dz", name: "mf doomz header", price: "$10", image: "/images/downloads/a96Dz.png" },
  { id: "gr2N5", name: "archive header", price: "$10", image: "/images/downloads/gr2N5.jpg" },
  { id: "y4LSv", name: "cozy header", price: "$10", image: "/images/downloads/y4LSv.jpg" },
];

export default function DownloadsPage() {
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

            <span className="link-line">make stuff / downloads</span>
          </SiteLink>

          <h1 className="type-project-title text-[var(--color-text-primary)]">
            downloads
          </h1>

          <p className="type-body-sm text-[var(--color-text-secondary)] mt-3 max-w-[380px]">
            twitter/x header packs, on payhip.
          </p>
        </Reveal>
      </GridSection>

      <GridSection>
        <Reveal className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-12 lg:py-16">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
            {PRODUCTS.map((p) => (
              <li key={p.id}>
                <a
                  href={`https://payhip.com/b/${p.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block interactive"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-auto transition-transform duration-300 ease-out group-hover:-translate-y-1.5 group-hover:-rotate-[0.8deg]"
                    loading="lazy"
                  />
                  <div className="flex items-baseline justify-between gap-4 mt-3">
                    <span className="text-[clamp(1.125rem,1.6vw,1.5rem)] leading-[1.1] tracking-[-0.02em] text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] link-line">
                      {p.name}
                    </span>
                    <span className="type-label text-[var(--color-text-secondary)]">
                      {p.price}
                    </span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </GridSection>

      <GridSection>
        <Reveal className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)] py-10 lg:py-14">
          <a
            href={PAYHIP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="type-label text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] interactive link-line"
          >
            visit the store ↗
          </a>
        </Reveal>
      </GridSection>

      <Footer />
    </Grid>
  );
}
