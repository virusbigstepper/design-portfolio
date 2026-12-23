import { Grid, GridSection } from "@/components/layout/Grid";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SelectedWork } from "@/components/work/SelectedWork";
import { DeskHero } from "@/components/hero/DeskHero";
import { Epigraph } from "@/components/layout/Epigraph";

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

      {/* The epigraph — the book quote that used to sit under the wordmark.
          It keeps its old role as a quiet closing line, now on the seam
          between the hero and the work rather than inside the hero. */}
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
