"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { playlist, type Track } from "@/data/playlist";

/**
 * AudioProvider
 *
 * Background music for the portfolio, played through the existing footer
 * "listen" control.
 *
 * Architecture:
 * - ONE <audio> element, created once here, above the route outlet (see
 *   app/layout.tsx). Client-side navigation between routes never unmounts
 *   this provider, so playback (or a paused state) survives every internal
 *   link. Track changes swap `audio.src` on the same element rather than
 *   creating a new one.
 * - No autoplay. The element starts paused and silent; only a user gesture
 *   (pressing play) can start it.
 * - First play with no track selected yet: pick a random track from the
 *   shuffle bag, then attempt to play it. If that track has no `src` yet
 *   (the common case until licensed audio is added), the control reports
 *   itself unavailable rather than pretending to play.
 *
 * Shuffle bag:
 * - `bagRef` holds a shuffled permutation of every track index. `next()`
 *   pulls one index at a time; when the bag empties, a new permutation is
 *   generated so all 10 tracks are heard once per cycle, and the new bag is
 *   reshuffled if its first pick would repeat the track that just finished.
 * - Manual "next" and automatic advance-on-end both draw from the same bag,
 *   so skipping ahead does not skip the shuffle order.
 *
 * History:
 * - `historyRef` records every track index actually played, in order, with
 *   `historyIndexRef` as the current position. "Previous" walks backward
 *   through this list rather than picking a new random track. If the user
 *   has gone back and then presses "next" again, next re-enters the existing
 *   history before pulling a fresh index from the bag — matching real
 *   listening history rather than branching randomly.
 *
 * Persistence (localStorage, lightweight preferences only):
 * - shuffle on/off, volume, and the last selected track id.
 * - Never resumes AUDIBLE playback automatically; only pre-fills the UI with
 *   the last track's metadata and restores volume/shuffle preference.
 */

const STORAGE_KEY = "portfolio-audio-prefs-v1";
/* What the player was doing a moment ago, for THIS tab only. Written while a
   track plays and read back on mount: if the click that opened the new page
   ended up reloading the document instead of routing to it, the track picks up
   where it was instead of dying with the old document. Session-scoped and
   short-lived, so a fresh visit still never starts on its own. */
const LIVE_KEY = "portfolio-audio-live-v1";
const LIVE_MAX_AGE_MS = 20000;
const DEFAULT_VOLUME = 0.2;

interface StoredPrefs {
  shuffle?: boolean;
  volume?: number;
  lastTrackId?: string;
}

function readPrefs(): StoredPrefs {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredPrefs) : {};
  } catch {
    return {};
  }
}

function writePrefs(prefs: StoredPrefs) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Storage unavailable (private mode, quota, etc). Preferences are
    // optional, so this is silently skipped rather than surfaced as an error.
  }
}

/** Fisher-Yates. Returns a new shuffled array of indices 0..n-1. */
function shuffledIndices(n: number): number[] {
  const arr = Array.from({ length: n }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** A new bag, reshuffled once more if it would start with `avoid`. */
function freshBag(n: number, avoid: number | null): number[] {
  let bag = shuffledIndices(n);
  if (avoid !== null && n > 1 && bag[0] === avoid) {
    bag = shuffledIndices(n);
    // Extremely unlikely to still collide twice for n=10, but guard anyway.
    if (bag[0] === avoid) {
      [bag[0], bag[1]] = [bag[1], bag[0]];
    }
  }
  return bag;
}

function writeLive(playing: boolean, trackId: string | null, t: number) {
  try {
    sessionStorage.setItem(
      LIVE_KEY,
      JSON.stringify({ playing, trackId, t, at: Date.now() }),
    );
  } catch {
    /* storage unavailable: nothing to restore, nothing breaks */
  }
}

function readLive(): { playing: boolean; trackId: string | null; t: number; at: number } | null {
  try {
    const raw = sessionStorage.getItem(LIVE_KEY);
    if (!raw) return null;
    const v = JSON.parse(raw) as { playing?: boolean; trackId?: string | null; t?: number; at?: number };
    if (typeof v?.at !== "number") return null;
    return { playing: !!v.playing, trackId: v.trackId ?? null, t: typeof v.t === "number" ? v.t : 0, at: v.at };
  } catch {
    return null;
  }
}

interface AudioState {
  track: Track | null;
  trackNumber: number; // 1-based position in the playlist, for display
  trackCount: number;
  /** Is the CURRENT track actually playable (has a src, loaded ok)? */
  available: boolean;
  playing: boolean;
  /** 0-1, mirrors the shared <audio> element's actual volume. */
  volume: number;
  muted: boolean;
  shuffle: boolean;
  /** 0-1 */
  progress: number;
  currentTime: number;
  duration: number;
  toggle: () => void;
  next: () => void;
  previous: () => void;
  toggleShuffle: () => void;
  /** `level` is 0-1; applied directly to the shared audio element. */
  setVolume: (level: number) => void;
  toggleMute: () => void;
  /** `fraction` is 0-1 along the track. */
  seek: (fraction: number) => void;
}

const AudioContext = createContext<AudioState | null>(null);

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const bagRef = useRef<number[]>([]);
  const historyRef = useRef<number[]>([]);
  const historyIndexRef = useRef(-1);
  const prefsRef = useRef<StoredPrefs>({});
  /** What the user last asked for: play or not. Kept apart from `audio.paused`
   *  because the platform can pause the element on its own (a route change on
   *  some mobile browsers does exactly that), and that is not a decision. */
  const wantsPlayRef = useRef(false);
  /** The id of whatever track the element currently holds, for the live record. */
  const currentIdRef = useRef<string | null>(null);
  const shuffleRef = useRef(true);
  /** Last non-zero volume, so unmuting restores it instead of jumping to 1.0. */
  const lastNonZeroVolumeRef = useRef(DEFAULT_VOLUME);

  const [trackIndex, setTrackIndex] = useState<number | null>(null);
  const [available, setAvailable] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolumeState] = useState(DEFAULT_VOLUME);
  const [muted, setMuted] = useState(false);
  const [shuffle, setShuffle] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  /* Create the element once, outside React's render tree, and restore
     lightweight preferences. Never starts playback. */
  useEffect(() => {
    const audio = new Audio();
    audio.preload = "metadata";
    /* In the document, not floating loose: a detached element is the first
       thing a mobile browser suspends when the page moves, and an element
       inside the document survives client-side navigation. It is invisible
       and takes no space either way. */
    audio.setAttribute("aria-hidden", "true");
    audio.style.display = "none";
    document.body.appendChild(audio);
    audioRef.current = audio;

    const prefs = readPrefs();
    prefsRef.current = prefs;

    const initialVolume = Math.min(Math.max(prefs.volume ?? DEFAULT_VOLUME, 0), 1);
    audio.volume = initialVolume;
    setVolumeState(initialVolume);
    setMuted(initialVolume === 0);
    if (initialVolume > 0) {
      lastNonZeroVolumeRef.current = initialVolume;
    }

    if (typeof prefs.shuffle === "boolean") {
      setShuffle(prefs.shuffle);
      shuffleRef.current = prefs.shuffle;
    }

    // Pre-fill the displayed track from the last session, WITHOUT playing
    // audio — but the shared element's `src` DOES need to be assigned now,
    // otherwise React shows "Track X" while `audio.src` is still empty, and
    // the first press of Play (from either header or footer) calls
    // audio.play() on a sourceless element, which rejects silently. Setting
    // `.src` here does not violate the no-autoplay rule: loading a source is
    // allowed before a user gesture, only starting playback is not.
    if (prefs.lastTrackId) {
      const idx = playlist.findIndex((t) => t.id === prefs.lastTrackId);
      const restored = idx !== -1 ? playlist[idx] : null;
      if (restored) {
        setTrackIndex(idx);
        historyRef.current = [idx];
        historyIndexRef.current = 0;
        if (restored.src) {
          audio.src = restored.src;
          currentIdRef.current = restored.id;
        }
      }
    }

    /* Picking the track back up after a document reload that happened mid-song
       (a route change that fell back to a full load tears the app down, and
       with it the old player). Only within seconds of the last write, so an
       ordinary visit still starts silent. */
    const live = readLive();
    if (live && live.playing && Date.now() - live.at < LIVE_MAX_AGE_MS) {
      const liveIdx = live.trackId ? playlist.findIndex((t) => t.id === live.trackId) : -1;
      const resumed = liveIdx !== -1 ? playlist[liveIdx] : null;
      if (resumed && resumed.src) {
        setTrackIndex(liveIdx);
        historyRef.current = [liveIdx];
        historyIndexRef.current = 0;
        currentIdRef.current = resumed.id;
        audio.src = resumed.src;
        const resumeAt = live.t;
        audio.addEventListener(
          "loadedmetadata",
          () => {
            try {
              if (resumeAt > 0 && Number.isFinite(audio.duration) && resumeAt < audio.duration) {
                audio.currentTime = resumeAt;
              }
            } catch {
              /* seeking before the media is ready is not fatal */
            }
          },
          { once: true },
        );
        wantsPlayRef.current = true;
        audio
          .play()
          .then(() => setPlaying(true))
          .catch(() => {
            wantsPlayRef.current = false;
            setPlaying(false);
          });
      }
    }

    let lastLiveWrite = 0;
    const onTime = () => {
      setCurrentTime(audio.currentTime);
      if (audio.duration && Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
        setProgress(audio.currentTime / audio.duration);
      }
      const now = Date.now();
      if (now - lastLiveWrite > 800) {
        lastLiveWrite = now;
        writeLive(!audio.paused, currentIdRef.current, audio.currentTime);
      }
    };
    const onReady = () => setAvailable(true);
    const onPlay = () => {
      setPlaying(true);
      writeLive(true, currentIdRef.current, audio.currentTime);
    };
    const onPause = () => {
      setPlaying(false);
      writeLive(false, currentIdRef.current, audio.currentTime);
    };
    // Missing or undecodable file: keep the control inert for THIS track,
    // without crashing or leaving the rest of the site unaffected.
    const onError = () => {
      setAvailable(false);
      setPlaying(false);
    };
    const onEnded = () => {
      // Auto-advance to the next shuffle-queue track and try to play it.
      advanceRef.current?.(true);
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("loadedmetadata", onReady);
    audio.addEventListener("canplay", onReady);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("error", onError);
    audio.addEventListener("ended", onEnded);

    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("loadedmetadata", onReady);
      audio.removeEventListener("canplay", onReady);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("error", onError);
      audio.removeEventListener("ended", onEnded);
      audio.pause();
      audio.remove();
      audioRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /** Loads a track (by playlist index) into the shared element. Does not
   *  itself start playback — callers decide whether to play after loading. */
  const loadTrack = useCallback((index: number, autoplay: boolean) => {
    const audio = audioRef.current;
    const next = playlist[index];
    if (!audio || !next) return;

    setTrackIndex(index);
    setAvailable(false);
    setProgress(0);
    setCurrentTime(0);
    setDuration(0);

    currentIdRef.current = next.id;
    prefsRef.current = { ...prefsRef.current, lastTrackId: next.id };
    writePrefs(prefsRef.current);

    if (!next.src) {
      // Metadata-only track: nothing to load. Detach any previous source so
      // the element does not keep trying to play stale audio.
      audio.removeAttribute("src");
      audio.load();
      return;
    }

    audio.src = next.src;
    // Setting `.src` already schedules the browser's load; calling
    // `audio.load()` here too — immediately followed by `audio.play()` in
    // the same synchronous tick — is what made the very first play() call
    // on a cold element intermittently reject (NotSupportedError/AbortError)
    // depending on which control happened to be clicked first. Removing the
    // redundant `.load()` lets `.play()` itself drive loading, which browsers
    // handle reliably as part of the user-gesture play() call.
    if (autoplay) {
      wantsPlayRef.current = true;
      audio
        .play()
        .then(() => setPlaying(true))
        .catch((err) => {
          setPlaying(false);
          if (process.env.NODE_ENV !== "production") {
            console.error(`[audio] play() failed for "${next.id}" (${next.src}):`, err);
          }
        });
    }
  }, []);

  /** Draws the next index from the shuffle bag, refilling it if empty. */
  const drawFromBag = useCallback(
    (justPlayedIndex: number | null) => {
      if (!shuffleRef.current) {
        // Sequential mode: simple wrap-around through the playlist order.
        const n = playlist.length;
        return justPlayedIndex === null ? 0 : (justPlayedIndex + 1) % n;
      }
      if (bagRef.current.length === 0) {
        bagRef.current = freshBag(playlist.length, justPlayedIndex);
      }
      return bagRef.current.shift() ?? 0;
    },
    [],
  );

  /** Moves forward: either re-enter existing history (after a "previous"),
   *  or draw a fresh index from the shuffle bag and append it. */
  const advance = useCallback(
    (autoplay: boolean) => {
      const hist = historyRef.current;
      const atEnd = historyIndexRef.current >= hist.length - 1;

      let nextIndex: number;
      if (!atEnd) {
        historyIndexRef.current += 1;
        nextIndex = hist[historyIndexRef.current];
      } else {
        nextIndex = drawFromBag(trackIndex);
        hist.push(nextIndex);
        historyIndexRef.current = hist.length - 1;
      }
      loadTrack(nextIndex, autoplay);
    },
    [drawFromBag, loadTrack, trackIndex],
  );

  /* `ended` fires on the audio element itself, outside the render closure
     that defines `advance`, so a ref keeps the listener calling the latest
     version without re-attaching the event on every render. */
  const advanceRef = useRef<((autoplay: boolean) => void) | null>(null);
  useEffect(() => {
    advanceRef.current = advance;
  }, [advance]);

  const previous = useCallback(() => {
    const hist = historyRef.current;
    if (historyIndexRef.current > 0) {
      historyIndexRef.current -= 1;
      loadTrack(hist[historyIndexRef.current], true);
    } else if (hist.length > 0) {
      // Already at the earliest track in history: replay it rather than
      // inventing an earlier one.
      loadTrack(hist[0], true);
    }
  }, [loadTrack]);

  const next = useCallback(() => advance(true), [advance]);

  /** First press of play with nothing selected yet: choose a random track. */
  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (trackIndex === null) {
      const startIndex = drawFromBag(null);
      historyRef.current = [startIndex];
      historyIndexRef.current = 0;
      loadTrack(startIndex, true);
      return;
    }

    if (audio.paused) {
      const currentTrack = playlist[trackIndex];
      if (!currentTrack?.src) return; // nothing playable — no-op

      // Defensive check: `audio.currentSrc` is the browser's resolved,
      // absolute URL for whatever source it actually has loaded (empty
      // string if none). Comparing it against the expected track's resolved
      // URL — rather than trusting that some earlier step already assigned
      // it — is what guarantees the invariant "audio.src corresponds to
      // currentTrack.src" before play() is ever called, regardless of how
      // the current track was selected (fresh mount restore, shuffle draw,
      // next/previous, etc).
      const expectedSrc = new URL(currentTrack.src, window.location.href).href;
      if (audio.currentSrc !== expectedSrc) {
        // Source is missing or stale — (re)assign and load before playing.
        // This re-enters the same loadTrack() path used by next/previous,
        // so there is exactly one place that assigns src + attempts play.
        loadTrack(trackIndex, true);
        return;
      }

      wantsPlayRef.current = true;
      audio
        .play()
        .then(() => setPlaying(true))
        .catch((err) => {
          wantsPlayRef.current = false;
          setPlaying(false);
          if (process.env.NODE_ENV !== "production") {
            console.error(
              `[audio] play() failed for "${currentTrack.id}" (${currentTrack.src}):`,
              err,
            );
          }
        });
    } else {
      wantsPlayRef.current = false;
      audio.pause();
    }
  }, [drawFromBag, loadTrack, trackIndex]);

  /* The track the user started must still be playing after an in-site
     navigation. Client-side routing keeps this provider and its element
     alive, but a mobile browser can pause the element on its own when the
     route changes — so on every route change, if the user's last ask was
     "play" and the element came back paused, resume it from where it was.
     A pause the user asked for leaves wantsPlayRef false and is left alone. */
  const pathname = usePathname();
  const lastPathRef = useRef(pathname);
  useEffect(() => {
    if (lastPathRef.current === pathname) return;
    lastPathRef.current = pathname;
    const audio = audioRef.current;
    if (!audio || !wantsPlayRef.current || !audio.src || !audio.paused) return;
    audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => {
        wantsPlayRef.current = false;
        setPlaying(false);
      });
  }, [pathname]);

  const toggleShuffle = useCallback(() => {
    setShuffle((prev) => {
      const next = !prev;
      shuffleRef.current = next;
      bagRef.current = []; // stale bag/sequence no longer applies
      prefsRef.current = { ...prefsRef.current, shuffle: next };
      writePrefs(prefsRef.current);
      return next;
    });
  }, []);

  /** Applied directly to the shared element; never restarts the track,
   *  resets progress, or touches shuffle/history — it only ever touches
   *  `audio.volume`. */
  const setVolume = useCallback((level: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    const clamped = Math.min(Math.max(level, 0), 1);
    audio.volume = clamped;
    setVolumeState(clamped);
    setMuted(clamped === 0);
    if (clamped > 0) {
      lastNonZeroVolumeRef.current = clamped;
    }
    prefsRef.current = { ...prefsRef.current, volume: clamped };
    writePrefs(prefsRef.current);
  }, []);

  /** Mute sets volume to 0; unmute restores the last non-zero volume (never
   *  jumps to 1.0). Implemented purely in terms of `setVolume`, so it is the
   *  same single code path that touches `audio.volume`. */
  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.volume > 0) {
      setVolume(0);
    } else {
      setVolume(lastNonZeroVolumeRef.current || DEFAULT_VOLUME);
    }
  }, [setVolume]);

  const seek = useCallback((fraction: number) => {
    const audio = audioRef.current;
    if (!audio || !audio.duration || !Number.isFinite(audio.duration)) return;
    const clamped = Math.min(Math.max(fraction, 0), 1);
    audio.currentTime = clamped * audio.duration;
    setProgress(clamped);
    setCurrentTime(clamped * audio.duration);
  }, []);

  const track = trackIndex !== null ? playlist[trackIndex] : null;

  const value = useMemo<AudioState>(
    () => ({
      track,
      trackNumber: trackIndex !== null ? trackIndex + 1 : 0,
      trackCount: playlist.length,
      available,
      playing,
      volume,
      muted,
      shuffle,
      progress,
      currentTime,
      duration,
      toggle,
      next,
      previous,
      toggleShuffle,
      setVolume,
      toggleMute,
      seek,
    }),
    [
      track,
      trackIndex,
      available,
      playing,
      volume,
      muted,
      shuffle,
      progress,
      currentTime,
      duration,
      toggle,
      next,
      previous,
      toggleShuffle,
      setVolume,
      toggleMute,
      seek,
    ],
  );

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
}

export function useAudio() {
  const ctx = useContext(AudioContext);
  if (!ctx) throw new Error("useAudio must be used inside AudioProvider");
  return ctx;
}
