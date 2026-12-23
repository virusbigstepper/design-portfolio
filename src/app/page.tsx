import { Grid, GridSection } from "@/components/layout/Grid";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SelectedWork } from "@/components/work/SelectedWork";
import { DeskHero } from "@/components/hero/DeskHero";

/**
 * Home
 *
 * The hero is the approved desk composition: name, the canvas-style statement,
 * the folder with the three files peeking out, and the three sections that
 * spread around it on click. The header stays the real one (theme toggle, music
 * control, resume, email) and Selected Work and the footer follow unchanged.
 */
export default function Home() {
  return (
    <>
      <Grid>
        <GridSection noBorderTop>
          <Header />
        </GridSection>
      </Grid>

      <DeskHero />

      <Grid>
        <GridSection>
          <SelectedWork />
        </GridSection>
        <Footer />
      </Grid>
    </>
  );
}
