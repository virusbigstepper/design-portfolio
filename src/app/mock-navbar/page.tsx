import { Grid, GridSection } from "@/components/layout/Grid";
import { StickyHeader, DividedBar, type HeaderVariant, type MailMode, type NavTone } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SelectedWork } from "@/components/work/SelectedWork";
import { DeskHero } from "@/components/hero/DeskHero";
import { Epigraph } from "@/components/layout/Epigraph";

/* MOCK route: the home page with one of the navbar variants on top.
   /mock-navbar?v=a  the pill, all the time
   /mock-navbar?v=b  the plain bar over the hero, a glass pill after it
   &m=text|both|button  the mail option: address as now, address plus the
                        circular button, or the circular button alone */
export default async function MockNavbar({
  searchParams,
}: {
  searchParams: Promise<{ v?: string; m?: string; n?: string; t?: string; h?: string }>;
}) {
  const { v, m, n, t, h } = await searchParams;
  const hint = h === "alias" ? "my alias" : h === "thats" ? "thats my alias" : "virusbigstepper";
  const divided = n === "divided";
  const tone: NavTone = t === "blueBar" ? "blueBar" : t === "bluePill" ? "bluePill" : "default";
  const variant: HeaderVariant = v === "b" ? "pillOnScroll" : "pill";
  const mail: MailMode = m === "button" ? "button" : m === "both" ? "both" : "text";

  return (
    <>
      {divided ? <DividedBar tone={tone} hint={hint} /> : <StickyHeader variant={variant} mail={mail} />}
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
