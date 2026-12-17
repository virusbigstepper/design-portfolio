import type { Metadata } from "next";
import { fontBody, fontDisplay, fontSerif } from "@/lib/fonts";
import { AudioProvider } from "@/components/audio/AudioProvider";
import { PageTransition } from "@/components/motion/PageTransition";
import { VirusMark } from "@/components/layout/VirusMark";
import { Splash } from "@/components/motion/Splash";
import "@/styles/globals.css";
import { Analytics } from "@vercel/analytics/next";

const SITE_URL = "https://nileshranjan.me";
const TITLE = "Nilesh Ranjan | Product & Graphic Designer";
const DESCRIPTION =
  "Designer in Delhi working on product UI and brand visuals. Previously design intern at Gravity. Open to product design internships.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Nilesh Ranjan",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`bg-mono ${fontDisplay.variable} ${fontBody.variable} ${fontSerif.variable}`}
    >
      <head>
        {/*
          Theme gate: applied BEFORE first paint. Dark is the default for a
          first visit; anyone who has chosen light keeps it. Nothing is written
          here, so the toggle stays the only thing that sets a preference.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `var t=null;try{t=localStorage.getItem("nr-theme")}catch(e){}if(t!=="light")document.documentElement.setAttribute("data-theme","dark")`,
          }}
        />
        {/*
          Scroll reveals start hidden and are shown by IntersectionObserver.
          Without JS there is no observer, so force them visible — content must
          never be permanently invisible.
        */}
        <noscript>
          <style>{`[data-reveal],[data-reveal] .stagger-child{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        {/*
          Splash gate (mock): decides BEFORE first paint whether the intro
          plays, so the blue overlay covers the very first frame with no flash
          of the page beneath. Homepage only, once per session, never under
          reduced motion; `?splash` forces it for demos. Any storage error
          just means the splash plays again next load.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(location.pathname==="/"&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(new URLSearchParams(location.search).has("splash")||!sessionStorage.getItem("nr-splash-seen")))document.documentElement.classList.add("has-splash")}catch(e){}`,
          }}
        />
      </head>
      <body>
        {/*
          AudioProvider sits ABOVE the route outlet so the <audio> element is
          never unmounted during client-side navigation. That is what keeps the
          track playing (and keeps a paused track paused) across routes.
        */}
        <AudioProvider>
          <PageTransition>{children}</PageTransition>
          {/* Splash intro overlay (mock). Renders markup only; the inline
              gate above and CSS decide visibility and timing. Sits outside
              PageTransition like VirusMark so navigation never replays it. */}
          <Splash />
          {/* Persistent personal signature mark / home control. Outside the
              PageTransition so it never re-animates on navigation. */}
          <VirusMark />
        </AudioProvider>
        <Analytics />
      </body>
    </html>
  );
}
