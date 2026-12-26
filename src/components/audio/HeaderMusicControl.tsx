"use client";

import { useAudio } from "./AudioProvider";

/**
 * HeaderMusicControl
 *
 * Tiny piece of nav metadata, not a player widget. Lives in the top
 * navigation, immediately before "view code portfolio </> →", and reads/
 * writes the exact same AudioProvider state as the footer player — there is
 * only one shared <audio> element, so pressing this control and pressing the
 * footer's play/pause button are indistinguishable to the underlying state.
 *
 * States:
 * - before playback ever started (`track` is null): "play music" with a
 *   music-note glyph.
 * - now playing: compact pause glyph + current track title. Hovering /
 *   focusing reveals the artist just underneath, without a card or popover.
 * - paused (a track is loaded but not playing): play glyph + current track
 *   title. Clicking resumes the SAME track from the SAME position — this is
 *   exactly what `toggle()` already does, since it only chooses a new random
 *   track when nothing has been loaded yet.
 *
 * No card, no pill, no background, no border — matches the plain-text nav
 * language used by "view code portfolio" beside it. On small screens the
 * title/artist are hidden and only the glyph remains, so the header never
 * overflows.
 */
export function HeaderMusicControl({ iconOnly = false }: { iconOnly?: boolean }) {
  const { track, playing, toggle } = useAudio();

  const isIdle = track === null;
  const label = isIdle
    ? "Play music"
    : playing
      ? "Pause music"
      : `Resume ${track.title}`;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      aria-pressed={playing}
      className={
        "group flex items-center gap-1.5 type-label interactive " +
        (iconOnly
          ? "text-current "
          : "text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] ") +
        "max-w-[9rem] sm:max-w-[11rem] focus-visible:outline-2 focus-visible:outline-[var(--color-accent)] focus-visible:outline-offset-2 focus-visible:rounded-sm"
      }
    >
      {isIdle ? (
        <>
          <NoteIcon />
          {!iconOnly && <span className="hidden sm:inline truncate">play music</span>}
        </>
      ) : playing ? (
        <>
          <PauseIcon />
          {!iconOnly && (<span className="hidden sm:flex sm:flex-col sm:items-start leading-tight min-w-0">
            <span className="truncate">{track.title}</span>
            <span className="truncate type-micro text-[var(--color-text-muted)] max-h-0 overflow-hidden opacity-0 group-hover:max-h-4 group-hover:opacity-100 group-focus-visible:max-h-4 group-focus-visible:opacity-100 transition-[max-height,opacity] duration-150">
              {track.artist}
            </span>
          </span>)}
        </>
      ) : (
        <>
          <PlayIcon />
          {!iconOnly && (<span className="hidden sm:flex sm:flex-col sm:items-start leading-tight min-w-0">
            <span className="truncate">{track.title}</span>
            <span className="truncate type-micro text-[var(--color-text-muted)] max-h-0 overflow-hidden opacity-0 group-hover:max-h-4 group-hover:opacity-100 group-focus-visible:max-h-4 group-focus-visible:opacity-100 transition-[max-height,opacity] duration-150">
              {track.artist}
            </span>
          </span>)}
        </>
      )}
    </button>
  );
}

function NoteIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M4.5 9.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM9 8a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z"
        fill="currentColor"
      />
      <path d="M6 6.5V2.2a.3.3 0 0 1 .38-.29L10.5 3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true" className="shrink-0 text-[var(--color-accent)]">
      <path d="M3 1.5v7M7 1.5v7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M2 1.3v7.4L8 5z" fill="currentColor" />
    </svg>
  );
}
