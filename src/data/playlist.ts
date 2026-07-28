/**
 * Playlist metadata for the footer player and header music control.
 *
 * `src` points at a predictable local path under `public/music/`. This file
 * is pure metadata and never fetches, scrapes, streams, or fabricates an
 * audio URL — it only declares where a licensed file WOULD live if dropped
 * into the project.
 *
 * To make a track playable: add the corresponding licensed .mp3 file at the
 * exact path below (see `public/music/README.md`). No code change is
 * needed — the player already treats a missing/unreachable file as
 * "metadata only, not currently playable" and handles the resulting error
 * event gracefully (see AudioProvider's `onError`), without crashing or
 * faking a playing state.
 */

export interface Track {
  id: string;
  title: string;
  artist: string;
  /** Path to an authorized audio file under /public/music/. */
  src: string;
}

export const playlist: Track[] = [
  { id: "one-more-night", title: "One More Night", artist: "Maroon 5", src: "/music/one-more-night.mp3" },
  { id: "instant-crush", title: "Instant Crush", artist: "Daft Punk", src: "/music/instant-crush.mp3" },
  { id: "pyar-encore", title: "Pyar Encore", artist: "Nanku", src: "/music/pyar-encore.mp3" },
  { id: "reflections", title: "Reflections", artist: "The Neighbourhood", src: "/music/reflections.mp3" },
  { id: "on-god", title: "On God", artist: "Kanye West", src: "/music/on-god.mp3" },
  { id: "payphone", title: "Payphone", artist: "Maroon 5", src: "/music/payphone.mp3" },
  { id: "kammy-like-i-do", title: "Kammy (Like I Do)", artist: "Fred again..", src: "/music/kammy-like-i-do.mp3" },
  { id: "thinkin-bout-you", title: "Thinkin Bout You", artist: "Frank Ocean", src: "/music/thinkin-bout-you.mp3" },
  { id: "end-of-summer", title: "End of Summer", artist: "Tame Impala", src: "/music/end-of-summer.mp3" },
  { id: "mrignaini", title: "Mrignaini", artist: "Nanku", src: "/music/mrignaini.mp3" },
];
