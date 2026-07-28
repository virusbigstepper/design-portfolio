"use client";

import { useRef, useState } from "react";
import { useAudio } from "./AudioProvider";

/** Fixed bar heights — deterministic, so SSR and client markup match. */
const BARS = [6, 10, 4, 13, 8, 15, 5, 11, 7, 14, 4, 9, 12, 6, 10];

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

/**
 * FooterPlayer
 *
 * The footer "listen" visual — a small piece of personal metadata, not a
 * music app. Visual language is unchanged from the original static version:
 * play glyph, thin waveform, hairline progress track, tiny type.
 *
 * - Bars ahead of the playhead are grid-line grey; bars behind it are accent
 *   blue, so the waveform reads as "active" during playback without
 *   animating continuously. Under prefers-reduced-motion this is still just a
 *   colour split — there was never a per-bar animation to remove.
 * - The progress track is a real slider: click or drag to seek, and arrow
 *   keys work for keyboard users (only while the slider itself is focused).
 * - Track title / artist / counter come from the shared playlist; long
 *   titles truncate rather than breaking the layout.
 * - When the current track has no audio source yet, the control renders
 *   inert and unfocusable rather than offering a button that cannot work.
 */
export function FooterPlayer() {
  const {
    track,
    trackNumber,
    trackCount,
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
  } = useAudio();
  const trackRef = useRef<HTMLDivElement>(null);
  const scrubbing = useRef(false);
  const [volumeOpen, setVolumeOpen] = useState(false);

  const seekFromEvent = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    seek((clientX - rect.left) / rect.width);
  };

  const activeBars = Math.round(progress * BARS.length);

  return (
    <div className="mt-1 flex flex-col gap-2 max-w-[200px]">
      {/* Track metadata — title / artist, fades per track via the `key`. */}
      <div key={track?.id ?? "none"} className="min-w-0">
        <p className="type-body-sm text-[var(--color-text-primary)] truncate">
          {track?.title ?? "nothing selected"}
        </p>
        <p className="type-micro text-[var(--color-text-muted)] truncate">
          {track?.artist ?? "press play to shuffle a track"}
        </p>
      </div>

      <div className="flex items-center gap-2">
        {/* Previous */}
        <button
          type="button"
          onClick={previous}
          disabled={trackNumber === 0}
          aria-label="Previous track"
          className="relative flex items-center justify-center w-4 h-4 text-[var(--color-text-secondary)] shrink-0 interactive hover:text-[var(--color-accent)] disabled:opacity-30 disabled:cursor-default before:absolute before:-inset-2.5 before:content-['']"
        >
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
            <path d="M6 1L2 4l4 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Play / pause */}
        <button
          type="button"
          onClick={toggle}
          disabled={trackNumber !== 0 && !available}
          aria-label={playing ? "Pause" : "Play"}
          aria-pressed={playing}
          className="group relative flex items-center justify-center w-5 h-5 rounded-full border border-[var(--color-border)] text-[var(--color-accent)] shrink-0 interactive hover:border-[var(--color-accent)] disabled:opacity-40 disabled:cursor-default before:absolute before:-inset-2 before:content-['']"
        >
          {playing ? (
            <svg width="7" height="7" viewBox="0 0 7 7" fill="none" aria-hidden="true">
              <path d="M2 1v5M5 1v5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="7" height="7" viewBox="0 0 7 7" fill="none" aria-hidden="true">
              <path d="M1.5 1L6 3.5L1.5 6z" fill="currentColor" />
            </svg>
          )}
        </button>

        {/* Next */}
        <button
          type="button"
          onClick={next}
          aria-label="Next track"
          className="relative flex items-center justify-center w-4 h-4 text-[var(--color-text-secondary)] shrink-0 interactive hover:text-[var(--color-accent)] before:absolute before:-inset-2.5 before:content-['']"
        >
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
            <path d="M2 1l4 3-4 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Waveform — reflects position, does not animate on its own. */}
        <div className="flex items-end gap-[2px] h-4 ml-1" aria-hidden="true">
          {BARS.map((h, i) => (
            <span
              key={i}
              className={
                available && playing && i < activeBars
                  ? "w-[2px] bg-[var(--color-accent)] interactive"
                  : "w-[2px] bg-[var(--color-grid-line)] interactive"
              }
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
      </div>

      {/* Seek track */}
      <div
        ref={trackRef}
        role="slider"
        tabIndex={available ? 0 : -1}
        aria-label="Seek through track"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress * 100)}
        aria-disabled={!available}
        onPointerDown={(e) => {
          if (!available) return;
          scrubbing.current = true;
          (e.currentTarget as HTMLElement).setPointerCapture?.(e.pointerId);
          seekFromEvent(e.clientX);
        }}
        onPointerMove={(e) => {
          if (!available || !scrubbing.current) return;
          seekFromEvent(e.clientX);
        }}
        onPointerUp={() => {
          scrubbing.current = false;
        }}
        onPointerCancel={() => {
          scrubbing.current = false;
        }}
        onKeyDown={(e) => {
          if (!available) return;
          if (e.key === "ArrowRight") {
            e.preventDefault();
            seek(progress + 0.05);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            seek(progress - 0.05);
          }
        }}
        className={`relative h-[1px] w-full bg-[var(--color-grid-line)] ${
          available ? "cursor-pointer touch-none" : ""
        }`}
      >
        <span
          className="absolute left-0 top-0 h-[1px] bg-[var(--color-accent)]"
          style={{ width: `${Math.max(progress * 100, 0)}%` }}
        />
        <span
          className="absolute top-1/2 -translate-y-1/2 w-1 h-1 rounded-full bg-[var(--color-accent)] interactive"
          style={{ left: `${Math.max(progress * 100, 0)}%` }}
        />
      </div>

      {/* Counter + time + shuffle + mute — one quiet metadata row. */}
      <div className="flex items-center justify-between gap-2">
        <span className="type-micro text-[var(--color-text-muted)] tabular-nums shrink-0">
          {trackNumber === 0
            ? `00 / ${String(trackCount).padStart(2, "0")}`
            : `${String(trackNumber).padStart(2, "0")} / ${String(trackCount).padStart(2, "0")}`}
        </span>

        {available && (
          <span className="type-micro text-[var(--color-text-muted)] tabular-nums truncate hidden sm:inline">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        )}

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={toggleShuffle}
            aria-label="Shuffle"
            aria-pressed={shuffle}
            className={`type-micro interactive hover:text-[var(--color-accent)] ${
              shuffle ? "text-[var(--color-accent)]" : "text-[var(--color-text-muted)]"
            }`}
          >
            shuffle
          </button>
          {available && (
            <div
              className="relative flex items-center"
              onMouseEnter={() => setVolumeOpen(true)}
              onMouseLeave={() => setVolumeOpen(false)}
            >
              <button
                type="button"
                onClick={() => {
                  // Desktop: hover already revealed the slider, so a click
                  // here always means "toggle mute". Touch (no hover): the
                  // first tap only reveals the slider so it can be dragged;
                  // a second tap, with the slider already visible, mutes —
                  // avoiding an accidental mute on first touch.
                  if (!volumeOpen) {
                    setVolumeOpen(true);
                    return;
                  }
                  toggleMute();
                }}
                aria-label={muted ? "Unmute" : "Mute"}
                aria-pressed={muted}
                aria-expanded={volumeOpen}
                className="relative flex items-center justify-center w-4 h-4 text-[var(--color-text-muted)] hover:text-[var(--color-accent)] interactive before:absolute before:-inset-2.5 before:content-['']"
              >
                <SpeakerIcon muted={muted} />
              </button>

              {/* Small horizontal slider — revealed on hover (desktop) or
                  tap (mobile/touch), never a card/popover. Dragging it only
                  calls setVolume(), which touches audio.volume alone. */}
              <div
                className={`absolute right-full top-1/2 -translate-y-1/2 pr-1.5 transition-opacity duration-150 ${
                  volumeOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              >
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  aria-label="Volume"
                  className="w-12 h-[2px] accent-[var(--color-accent)] cursor-pointer align-middle"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SpeakerIcon({ muted }: { muted: boolean }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M1 4.5h2L6 2v8L3 7.5H1v-3Z" fill="currentColor" />
      {muted ? (
        <path
          d="M8 4.5l3 3M11 4.5l-3 3"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M8.2 4.2a2.6 2.6 0 0 1 0 3.6"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
        />
      )}
    </svg>
  );
}
