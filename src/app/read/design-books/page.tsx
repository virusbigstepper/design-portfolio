import type { Metadata } from "next";
import { Grid, GridSection } from "@/components/layout/Grid";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { books, courses } from "@/data/reading";
import { SiteLink } from "@/components/ui/SiteLink";

export const metadata: Metadata = {
  title: "Design Books — Nilesh Ranjan",
  description: "Books and courses that shaped how I design.",
};

export default function DesignBooksPage() {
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

            <span className="link-line">read more / design books</span>
          </SiteLink>

          <h1 className="type-project-title text-[var(--color-text-primary)]">
            design books
          </h1>

          <p className="type-body-sm text-[var(--color-text-secondary)] mt-3 max-w-[380px]">
            three books and a course i actually finished.
          </p>
        </Reveal>
      </GridSection>

      <GridSection>
        <div className="px-[var(--spacing-page-x)] lg:px-[var(--spacing-page-x-lg)]">
          <Reveal className="border-b border-[var(--color-border)] py-12 lg:py-16">
            <h2 className="type-label text-[var(--color-text-secondary)] mb-6">
              books
            </h2>
            <ul className="flex flex-col gap-14 lg:gap-20 pl-3 lg:pl-4">
              {books.map((book, i) => (
                <li
                  key={i}
                  className={[
                    "flex items-center gap-6 lg:gap-10",
                    i % 2 === 1 ? "lg:ml-[16%]" : "",
                  ].join(" ")}
                >
                  {book.image && (
                    <img
                      src={book.image}
                      alt={`${book.title} cover`}
                      className={[
                        "w-24 lg:w-36 h-auto object-cover shrink-0 transition-transform duration-300 ease-out hover:-translate-y-2",
                        ["-rotate-[5deg]", "rotate-[4deg]", "-rotate-[2deg]"][i % 3],
                      ].join(" ")}
                      loading="lazy"
                    />
                  )}
                  <div>
                    <p className="text-[clamp(1.75rem,3.4vw,3.5rem)] leading-[1] tracking-[-0.03em] text-[var(--color-text-primary)] max-w-[760px]">
                      {book.title}
                    </p>
                    <p className="type-body-sm text-[var(--color-text-secondary)] mt-3">
                      {book.author}
                    </p>
                    {book.note && (
                      <p className="type-body-sm text-[var(--color-text-muted)] mt-1 max-w-[520px]">
                        {book.note}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="py-12 lg:py-16">
            <h2 className="type-label text-[var(--color-text-secondary)] mb-6">
              courses
            </h2>
            <ul className="flex flex-col gap-6">
              {courses.map((course, i) => (
                <li key={i}>
                  <p className="text-[clamp(2rem,4.6vw,4.75rem)] leading-[0.98] tracking-[-0.035em] text-[var(--color-text-primary)] max-w-[900px]">
                    {course.title}
                  </p>
                  <p className="type-body-sm text-[var(--color-text-secondary)] mt-3">
                    {course.instructor}
                    {course.platform ? `, ${course.platform}` : ""}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </GridSection>

      <Footer />
    </Grid>
  );
}
