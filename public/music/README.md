# Playlist audio

The footer player and the header music control share one playlist, defined in
`src/data/playlist.ts`. Each track points at a predictable path under this
directory:

```
public/music/one-more-night.mp3      01 — One More Night — Maroon 5
public/music/instant-crush.mp3       02 — Instant Crush — Daft Punk
public/music/pyar-encore.mp3         03 — Pyar Encore — Nanku
public/music/reflections.mp3         04 — Reflections — The Neighbourhood
public/music/on-god.mp3              05 — On God — Kanye West
public/music/payphone.mp3            06 — Payphone — Maroon 5
public/music/kammy-like-i-do.mp3     07 — Kammy (Like I Do) — Fred again..
public/music/thinkin-bout-you.mp3    08 — Thinkin Bout You — Frank Ocean
public/music/end-of-summer.mp3       09 — End of Summer — Tame Impala
public/music/mrignaini.mp3           10 — Mrignaini — Nanku
```

Drop a licensed file at the exact path/filename above and that track becomes
playable automatically — no code change needed. Any track whose file is
missing or fails to load is skipped safely: the player will not crash, fake a
playing state, animate the equalizer, or advance progress for it.

This project does NOT download, scrape, stream-rip, or otherwise obtain
copyrighted recordings. You are responsible for supplying files you have the
rights to use.

Playback notes:
- no autoplay — playback only ever starts from a user click (header or footer)
- volume defaults to 0.4, not full
- shuffle-bag playback: all 10 tracks play once before any repeat
- playback and pause state persist across internal navigation, because the
  shared `<audio>` element lives above the route outlet in `src/app/layout.tsx`
- a browser refresh stops playback; it never resumes automatically

Use web-optimised files. Something in the 2-6 MB range per track is
reasonable; very large files will hurt first load and seeking responsiveness.
