/**
 * Playlist metadata for the footer player and header music control.
 *
 * Audio files are hosted externally on Cloudflare R2.
 * NEXT_PUBLIC_AUDIO_BASE_URL controls the audio origin so the storage
 * provider/domain can change without modifying individual track metadata.
 */

export interface Track {
  id: string;
  title: string;
  artist: string;
  src: string;
}

const AUDIO_BASE_URL = "https://audio.nileshranjan.me";

export const playlist: Track[] = [
  {
    id: "one-more-night",
    title: "One More Night",
    artist: "Maroon 5",
    src: `${AUDIO_BASE_URL}/one-more-night.mp3`,
  },
  {
    id: "instant-crush",
    title: "Instant Crush",
    artist: "Daft Punk",
    src: `${AUDIO_BASE_URL}/instant-crush.mp3`,
  },
  {
    id: "pyar-encore",
    title: "Pyar Encore",
    artist: "Nanku",
    src: `${AUDIO_BASE_URL}/pyar-encore.mp3`,
  },
  {
    id: "reflections",
    title: "Reflections",
    artist: "The Neighbourhood",
    src: `${AUDIO_BASE_URL}/reflections.mp3`,
  },
  {
    id: "on-god",
    title: "On God",
    artist: "Kanye West",
    src: `${AUDIO_BASE_URL}/on-god.mp3`,
  },
  {
    id: "payphone",
    title: "Payphone",
    artist: "Maroon 5",
    src: `${AUDIO_BASE_URL}/payphone.mp3`,
  },
  {
    id: "kammy-like-i-do",
    title: "Kammy (Like I Do)",
    artist: "Fred again..",
    src: `${AUDIO_BASE_URL}/kammy-like-i-do.mp3`,
  },
  {
    id: "thinkin-bout-you",
    title: "Thinkin Bout You",
    artist: "Frank Ocean",
    src: `${AUDIO_BASE_URL}/thinkin-bout-you.mp3`,
  },
  {
    id: "end-of-summer",
    title: "End of Summer",
    artist: "Tame Impala",
    src: `${AUDIO_BASE_URL}/end-of-summer.mp3`,
  },
  {
    id: "mrignaini",
    title: "Mrignaini",
    artist: "Nanku",
    src: `${AUDIO_BASE_URL}/mrignaini.mp3`,
  },
];