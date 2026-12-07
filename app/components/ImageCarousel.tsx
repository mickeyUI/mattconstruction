"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

export interface CarouselSlide {
  src: string;
  alt: string;
  label?: string;
}

export interface ImageCarouselProps {
  slides: CarouselSlide[];
  intervalMs?: number;
  autoPlay?: boolean;
  className?: string;
  sizes?: string;
  ariaLabel?: string;
}

/**
 * Formats a zero-based slide index and total count into a padded two-digit counter string.
 */
function formatSlideCounter(index: number, total: number): string {
  const current = String(index + 1).padStart(2, "0");
  const count = String(total).padStart(2, "0");
  return `${current} / ${count}`;
}

/**
 * Modular cross-fade image carousel with per-slide labels and an Apple-inspired
 * bottom progress-pill and play/pause controller styled for the project dark theme.
 */
export default function ImageCarousel({
  slides,
  intervalMs = 5000,
  autoPlay = true,
  className = "aspect-[16/10] w-full rounded-2xl border border-white/10 bg-neutral-900",
  sizes = "(max-width: 1024px) 100vw, 1024px",
  ariaLabel = "Project image gallery",
}: ImageCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [progress, setProgress] = useState(0);

  const elapsedRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);

  const slideCount = slides.length;
  const hasMultipleSlides = slideCount > 1;
  const safeIndex = slideCount > 0 ? activeIndex % slideCount : 0;

  /**
   * Advances to a specific slide index and resets the active slide timer progress.
   */
  const goToSlide = useCallback(
    (nextIndex: number) => {
      if (slideCount === 0) return;
      const wrapped = ((nextIndex % slideCount) + slideCount) % slideCount;
      setActiveIndex(wrapped);
      elapsedRef.current = 0;
      setProgress(0);
      lastFrameRef.current = null;
    },
    [slideCount],
  );

  /**
   * Toggles automatic slide progression while preserving current elapsed timer progress.
   */
  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      lastFrameRef.current = null;
      return !prev;
    });
  }, []);

  /**
   * Handles Left/Right arrow keys for slide navigation when the carousel region is focused.
   */
  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (!hasMultipleSlides) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goToSlide(safeIndex + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToSlide(safeIndex - 1);
      }
    },
    [safeIndex, goToSlide, hasMultipleSlides],
  );

  useEffect(() => {
    if (!isPlaying || !hasMultipleSlides) {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;

    /**
     * Updates the active pill progress bar via requestAnimationFrame and advances
     * to the next slide once the configured interval duration has elapsed.
     */
    const tick = (timestamp: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = timestamp;
      }

      const delta = timestamp - lastFrameRef.current;
      lastFrameRef.current = timestamp;
      elapsedRef.current += delta;

      if (elapsedRef.current >= intervalMs) {
        elapsedRef.current = 0;
        setProgress(0);
        setActiveIndex((prev) => (prev + 1) % slideCount);
      } else {
        setProgress(elapsedRef.current / intervalMs);
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, hasMultipleSlides, intervalMs, slideCount]);

  if (slideCount === 0) {
    return null;
  }

  const activeSlide = slides[safeIndex];
  const isDense = slideCount > 12;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={`relative overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-200 ${className}`}
    >
      {/* Cross-fading slide stack */}
      {slides.map((slide, index) => {
        const isActive = index === safeIndex;
        return (
          <div
            key={slide.src}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? "z-10 opacity-100" : "pointer-events-none z-0 opacity-0"
            }`}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes={sizes}
              className="object-cover"
            />
          </div>
        );
      })}

      {/* Subtle top and bottom scrims for label and controller legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-28 bg-gradient-to-b from-neutral-950/70 via-neutral-950/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-neutral-950/80 via-neutral-950/30 to-transparent"
      />

      {/* Top metadata bar: active image label + slide counter */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-3 p-4 sm:p-6">
        {activeSlide?.label ? (
          <div
            key={`label-${safeIndex}`}
            className="rounded-full border border-white/15 bg-neutral-950/75 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.16em] text-stone-100 uppercase backdrop-blur-md transition-opacity duration-500"
          >
            {activeSlide.label}
          </div>
        ) : (
          <span />
        )}

        {hasMultipleSlides && (
          <div className="rounded-full border border-white/15 bg-neutral-950/75 px-3 py-1.5 font-mono text-[11px] tracking-[0.16em] text-stone-300 tabular-nums backdrop-blur-md">
            {formatSlideCounter(safeIndex, slideCount)}
          </div>
        )}
      </div>

      {/* Bottom Apple-inspired pill indicator + play/pause controller */}
      {hasMultipleSlides && (
        <div className="absolute bottom-4 left-1/2 z-20 flex max-w-[calc(100%-2rem)] -translate-x-1/2 items-center gap-2.5 sm:bottom-5">
          <div
            role="tablist"
            aria-label="Select slide"
            className={`flex max-w-full items-center overflow-x-auto rounded-full border border-white/15 bg-neutral-950/75 py-2.5 shadow-lg backdrop-blur-md ${
              isDense ? "gap-1.5 px-3" : "gap-2 px-3.5"
            }`}
          >
            {slides.map((slide, index) => {
              const isActive = index === safeIndex;
              return (
                <button
                  key={slide.src}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={
                    slide.label
                      ? `Go to slide ${index + 1}: ${slide.label}`
                      : `Go to slide ${index + 1}`
                  }
                  onClick={() => goToSlide(index)}
                  className={`relative shrink-0 cursor-pointer overflow-hidden rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-200 ${
                    isActive
                      ? `${isDense ? "w-6 sm:w-7" : "w-8 sm:w-9"} h-1.5 bg-white/25`
                      : "h-1.5 w-1.5 bg-stone-400/50 hover:bg-stone-200/85"
                  }`}
                >
                  {isActive && (
                    <span
                      className="block h-full w-full origin-left rounded-full bg-stone-100"
                      style={{ transform: `scaleX(${progress})` }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause slideshow" : "Play slideshow"}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-neutral-950/75 text-stone-100 shadow-lg backdrop-blur-md transition-colors duration-200 hover:border-white/30 hover:bg-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-200"
          >
            {isPlaying ? (
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="currentColor"
                aria-hidden="true"
              >
                <rect x="2" y="1.5" width="2.75" height="9" rx="0.75" />
                <rect x="7.25" y="1.5" width="2.75" height="9" rx="0.75" />
              </svg>
            ) : (
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="currentColor"
                aria-hidden="true"
                className="translate-x-[0.5px]"
              >
                <path d="M3 1.75a.75.75 0 0 1 1.14-.64l6.5 4.25a.75.75 0 0 1 0 1.28l-6.5 4.25A.75.75 0 0 1 3 10.25V1.75Z" />
              </svg>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
