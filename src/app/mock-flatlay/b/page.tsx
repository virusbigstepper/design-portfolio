import type { Metadata } from "next";
import { MOCK_CSS, MockHeader, HeroOverlay, ProjectSections } from "../parts";

export const metadata: Metadata = { title: "hero mock — route 2", robots: { index: false } };

export default function Route2() {
  return (
    <main className="mk">
      <style dangerouslySetInnerHTML={{ __html: MOCK_CSS }} />
      <MockHeader />
      <HeroOverlay />
      <ProjectSections />
    </main>
  );
}
