import type { Metadata } from "next";
import { MOCK_CSS, MockHeader, HeroType, MatSection, ProjectSections } from "./parts";

export const metadata: Metadata = { title: "hero mock — route 1", robots: { index: false } };

export default function Route1() {
  return (
    <main className="mk">
      <style dangerouslySetInnerHTML={{ __html: MOCK_CSS }} />
      <MockHeader />
      <HeroType />
      <MatSection />
      <ProjectSections />
    </main>
  );
}
