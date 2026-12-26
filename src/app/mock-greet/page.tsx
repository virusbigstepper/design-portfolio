import { DeskHero } from "@/components/hero/DeskHero";
import { StickyHeader } from "@/components/layout/Header";

/* MOCK route: the hero with the "hello, i'm" line and the new copy.
   /mock-greet?v=eyebrow  the greeting replaces the PORTFOLIO — 2025 line
   /mock-greet?v=above    the greeting sits above the name, meta line stays */
export default async function MockGreet({
  searchParams,
}: {
  searchParams: Promise<{ v?: string }>;
}) {
  const { v } = await searchParams;
  return (
    <>
      <StickyHeader />
      <DeskHero mockGreet={v === "above" ? "above" : "eyebrow"} />
    </>
  );
}
