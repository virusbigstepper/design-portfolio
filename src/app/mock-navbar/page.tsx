import { Grid, GridSection } from "@/components/layout/Grid";
import { StickyHeader, type HeaderVariant } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SelectedWork } from "@/components/work/SelectedWork";
import { DeskHero } from "@/components/hero/DeskHero";
import { Epigraph } from "@/components/layout/Epigraph";

/* MOCK route: the home page with one of the navbar variants on top.
   /mock-navbar?v=a  the pill, all the time
   /mock-navbar?v=b  the plain bar over the hero, a tighter pill after it */
export default async function MockNavbar({
  searchParams,
}: {
  searchParams: Promise<{ v?: string }>;
}) {
  const { v } = await searchParams;
  const variant: HeaderVariant = v === "b" ? "pillOnScroll" : "pill";

  return (
    <>
      <StickyHeader variant={variant} />
      <DeskHero />
      <Grid>
        <GridSection>
          <div className="py-8 text-center lg:py-10 [&_figure]:mx-auto">
            <Epigraph />
          </div>
        </GridSection>
      </Grid>
      <Grid>
        <GridSection>
          <SelectedWork />
        </GridSection>
        <Footer />
      </Grid>
    </>
  );
}
