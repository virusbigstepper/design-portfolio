import type { Metadata } from "next";
import { fontDisplay, fontBody } from "@/lib/fonts";
import { AudioProvider } from "@/components/audio/AudioProvider";
import { PageTransition } from "@/components/motion/PageTransition";
import { VirusMark } from "@/components/layout/VirusMark";
import "@/styles/globals.css";

const SITE_URL = "https://nileshranjan.me";
const TITLE = "Nilesh Ranjan | Product & Visual Designer";
const DESCRIPTION =
  "Design student in Delhi designing product UI and brand visuals. Previously design intern at Gravity. Open to product design internships.";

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
    <html lang="en" className={`${fontDisplay.variable} ${fontBody.variable}`}>
      <head>
        {/*
          Scroll reveals start hidden and are shown by IntersectionObserver.
          Without JS there is no observer, so force them visible — content must
          never be permanently invisible.
        */}
        <noscript>
          <style>{`[data-reveal],[data-reveal] .stagger-child{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body>
        {/*
          AudioProvider sits ABOVE the route outlet so the <audio> element is
          never unmounted during client-side navigation. That is what keeps the
          track playing (and keeps a paused track paused) across routes.
        */}
        <AudioProvider>
          <PageTransition>{children}</PageTransition>
          {/* Persistent personal signature mark / home control. Outside the
              PageTransition so it never re-animates on navigation. */}
          <VirusMark />
        </AudioProvider>
      </body>
    </html>
  );
}
