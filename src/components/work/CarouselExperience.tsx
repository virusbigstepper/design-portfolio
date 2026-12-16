"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { carouselSets, CAROUSEL_RATIO } from "@/data/archive";

/**
 * CarouselExperience
 *
 * The Gravity carousels are three separate social posts, not one flat stream
 * of images — so the hierarchy here is set -> slide, matching how they were
 * authored (`assets/gravity-carousels/carousel-1..3`).
 *
 * Layout, top to bottom:
 * - set index — pick a carousel
 * - main viewer — the active slide, large, never cropped (object-contain)
 * - counter + thin progress line
 * - filmstrip — every slide in the active set, click to jump
 * - set switcher — move to the previous/next carousel
 *
 * Input modes: prev/next buttons, ArrowLeft/ArrowRight, filmstrip clicks, and
 * touch/pointer swipe on the main artwork. Arrow keys are ignored while focus
 * is inside another control that owns them (inputs, sliders, etc).
 *
 * Motion: forward/back slide transitions are a restrained cross-slide (16px
 * translate + opacity), 300ms, ease (0.22, 1, 0.36, 1) — collapsed entirely
 * under prefers-reduced-motion via the global rule plus a local guard so the
 * translate itself is skipped, not just shortened.
 */

const TRANSITION_MS = 300;
const TRANSITION = `${TRANSITION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`;

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

const ownsArrowKeys = (el: EventTarget | null) => {
  if (!(el instanceof HTMLElement)) return false;
  return Boolean(
    el.closest('[role="slider"], input, textarea, select, [contenteditable="true"]'),
  );
};

export function CarouselExperience({
  initialSet = 0,
  initialSlide = 0,
}: {
  initialSet?: number;
  initialSlide?: number;
}) {
  const setCount = carouselSets.length;
  const [setIndex, setSetIndex] = useState(
    Math.min(Math.max(initialSet, 0), setCount - 1),
  );
  const [slideIndex, setSlideIndex] = useState(initialSlide);
  const [direction, setDirection] = useState<1 | -1>(1);
  const reduced = useReducedMotion();

  const activeSet = carouselSets[setIndex];
  const slideCount = activeSet.slides.length;
  const clampedSlide = Math.min(Math.max(slideIndex, 0), slideCount - 1);
  const slide = activeSet.slides[clampedSlide];

  const filmstripRef = useRef<HTMLDivElement>(null);
  const thumbRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0);
  const [dragging, setDragging] = useState(false);

  const goToSlide = useCallback(
    (next: number, dir: 1 | -1) => {
      setDirection(dir);
      setSlideIndex(((next % slideCount) + slideCount) % slideCount);
    },
    [slideCount],
  );
  const prevSlide = useCallback(
    () => goToSlide(clampedSlide - 1, -1),
    [goToSlide, clampedSlide],
  );
  const nextSlide = useCallback(
    () => goToSlide(clampedSlide + 1, 1),
    [goToSlide, clampedSlide],
  );

  const selectSet = useCallback(
    (index: number) => {
      setSetIndex(((index % setCount) + setCount) % setCount);
      setSlideIndex(0);
      setDirection(1);
    },
    [setCount],
  );

  /* Keyboard: arrows move slides. Ignored while another control owns them. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (ownsArrowKeys(e.target)) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevSlide();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        nextSlide();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prevSlide, nextSlide]);

  /* Keep the active thumbnail in view when navigating with arrows/buttons. */
  useEffect(() => {
    thumbRefs.current[clampedSlide]?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [clampedSlide, reduced]);

  /* Touch / pointer swipe on the main artwork. */
  const onPointerDown = (e: React.PointerEvent) => {
    setDragging(true);
    startX.current = e.clientX;
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (!dragging) return;
    setDragging(false);
    const delta = e.clientX - startX.current;
    const width = containerRef.current?.clientWidth ?? 1;
    const threshold = Math.min(width * 0.12, 80);
    if (delta < -threshold) nextSlide();
    else if (delta > threshold) prevSlide();
  };

  /* Optional desktop affordance: click the left half of the artwork to go
     back, the right half to go forward. Skipped on touch (no hover) so it
     never conflicts with swipe, and skipped when the click landed on one of
     the explicit prev/next buttons. */
  const onViewerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if ((e.target as HTMLElement).closest("button")) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const isLeftHalf = e.clientX - rect.left < rect.width / 2;
    if (isLeftHalf) prevSlide();
    else nextSlide();
  };

  const progressPct = ((clampedSlide + 1) / slideCount) * 100;

  return (
    <div className="flex flex-col gap-8 lg:gap-10">
      {/* Set index — pick a carousel */}
      <div>
        <div
          role="tablist"
          aria-label="Carousel sets"
          className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-[var(--color-border)]"
        >
          {carouselSets.map((set, i) => (
            <button
              key={set.id}
              type="button"
              role="tab"
              aria-selected={i === setIndex}
              onClick={() => selectSet(i)}
              className="group relative flex flex-col gap-3 bg-[var(--color-bg)] px-4 py-4 text-left interactive"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`type-index tabular-nums ${
                    i === setIndex
                      ? "text-[var(--color-accent)]"
                      : "text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)]"
                  }`}
                  style={{ transition: `color var(--motion-fast) var(--ease-standard)` }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="type-metadata text-[var(--color-text-muted)] tabular-nums">
                  {set.slides.length} slides
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div
                  className="art-plate w-10 shrink-0 overflow-hidden bg-[var(--color-bg-card)]"
                  style={{ aspectRatio: CAROUSEL_RATIO }}
                >
                  <img
                    src={set.slides[0].src}
                    alt=""
                    aria-hidden="true"
                    className="w-full h-full object-cover transition-transform group-hover:scale-[1.03]"
                    style={{ transitionDuration: "var(--motion-medium)" }}
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-col gap-1 min-w-0">
                  <span className="type-body-sm text-[var(--color-text-primary)] leading-snug">
                    {set.title}
                  </span>
                  <span className="type-metadata text-[var(--color-text-secondary)] italic leading-snug line-clamp-2">
                    {set.hook}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main viewer */}
      <div className="flex flex-col gap-4">
        <div
          ref={containerRef}
          className="relative flex items-center justify-center min-h-[45dvh] lg:min-h-[62dvh] px-2 lg:px-8 touch-pan-y select-none carousel-viewer"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => setDragging(false)}
          onClick={onViewerClick}
        >
          <figure
            key={`${activeSet.id}-${clampedSlide}`}
            data-direction={direction === 1 ? "forward" : "backward"}
            className={`relative z-0 flex items-center justify-center w-full h-full ${
              reduced ? "" : "carousel-slide-enter"
            }`}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              draggable={false}
              className="carousel-stage-art max-h-[45dvh] lg:max-h-[62dvh] w-auto h-auto object-contain"
              style={{ aspectRatio: CAROUSEL_RATIO }}
              loading="eager"
            />
          </figure>

          {/* Visible prev/next controls, always available regardless of pointer type */}
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous slide"
            className="absolute left-1 lg:left-2 flex items-center justify-center w-9 h-9 text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] interactive z-20"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.3"
                    strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="absolute right-1 lg:right-2 flex items-center justify-center w-9 h-9 text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] interactive z-20"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.3"
                    strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        {/* gravity.fast — carousel title */}
        <div className="flex items-center justify-between gap-4 px-1">
          <div className="flex items-baseline gap-2 min-w-0">
            <span className="type-label text-[var(--color-accent)] shrink-0">
              gravity.fast
            </span>
            <span className="type-body-sm text-[var(--color-text-secondary)] truncate">
              {activeSet.title}
            </span>
          </div>
          <span className="type-metadata text-[var(--color-text-muted)] tabular-nums shrink-0">
            {String(clampedSlide + 1).padStart(2, "0")} / {String(slideCount).padStart(2, "0")}
          </span>
        </div>

        {/* Thin progress line */}
        <div
          className="h-px w-full bg-[var(--color-border)] overflow-hidden"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={slideCount}
          aria-valuenow={clampedSlide + 1}
          aria-label="Slide progress"
        >
          <div
            className="h-full bg-[var(--color-accent)]"
            style={{
              width: `${progressPct}%`,
              transition: reduced ? "none" : `width ${TRANSITION}`,
            }}
          />
        </div>
      </div>

      {/* Thumbnail filmstrip */}
      <div
        ref={filmstripRef}
        className="flex gap-2 overflow-x-auto pb-1 filmstrip-scroll"
        role="tablist"
        aria-label={`${activeSet.title} — slides`}
      >
        {activeSet.slides.map((s, i) => (
          <button
            key={s.src}
            ref={(el) => {
              thumbRefs.current[i] = el;
            }}
            type="button"
            role="tab"
            aria-selected={i === clampedSlide}
            aria-label={`View slide ${i + 1}`}
            onClick={() => goToSlide(i, i > clampedSlide ? 1 : -1)}
            className="group shrink-0 w-12 lg:w-14 overflow-hidden interactive"
            style={{
              aspectRatio: CAROUSEL_RATIO,
              opacity: i === clampedSlide ? 1 : 0.45,
              outline: i === clampedSlide ? "2px solid var(--color-accent)" : "none",
              outlineOffset: "2px",
              transition: `opacity var(--motion-fast) var(--ease-standard)`,
            }}
          >
            <img
              src={s.src}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover group-hover:opacity-100"
              style={{ transition: `opacity var(--motion-fast) var(--ease-standard)` }}
              loading="lazy"
            />
          </button>
        ))}
      </div>

      {/* Set switcher */}
      <div className="grid-row-line flex items-center justify-between pt-4">
        <button
          type="button"
          onClick={() => selectSet(setIndex - 1)}
          aria-label={`Previous carousel: ${carouselSets[(setIndex - 1 + setCount) % setCount].title}`}
          className="group flex items-center gap-2 type-label text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] interactive"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M8.5 3L4.5 7l4 4" stroke="currentColor" strokeWidth="1.2"
                  strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="link-line">previous carousel</span>
        </button>

        <span className="type-metadata text-[var(--color-text-muted)] tabular-nums">
          {String(setIndex + 1).padStart(2, "0")} / {String(setCount).padStart(2, "0")}
        </span>

        <button
          type="button"
          onClick={() => selectSet(setIndex + 1)}
          aria-label={`Next carousel: ${carouselSets[(setIndex + 1) % setCount].title}`}
          className="group flex items-center gap-2 type-label text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] interactive"
        >
          <span className="link-line">next carousel</span>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"
               className="link-nudge">
            <path d="M5.5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.2"
                  strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
