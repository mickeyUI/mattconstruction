"use client";

import { useEffect, useRef, useState } from "react";

const KEYFRAME_STEP = 10;
const BACKFILL_CONCURRENCY = 8;
const LERP_FACTOR = 0.12;

export interface ScrollBeat {
  id: string;
  fadeInStart: number;
  fadeInEnd: number;
  fadeOutStart: number;
  fadeOutEnd: number;
  align?: "left" | "right" | "center";
  eyebrow?: string;
  heading?: string;
  highlightedWords?: string[];
  headingColorClass?: string;
  headingStyle?: "hero" | "editorial";
  body?: string;
}

export interface ScrollSequenceCanvasProps {
  id?: string;
  framesDir: string;
  totalFrames: number;
  ariaLabel: string;
  beats: ScrollBeat[];
  heightClass?: string;
  showFilmFilter?: boolean;
  showScrollHint?: boolean;
  lazyLoad?: boolean;
}

/**
 * Splits a heading string and wraps any matched highlight words in MATT's accent red.
 */
function renderHeadingWithHighlights(
  heading: string,
  highlightedWords?: string[],
) {
  if (!highlightedWords || highlightedWords.length === 0) {
    return heading;
  }

  const escaped = highlightedWords.map((word) =>
    word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
  );
  const pattern = new RegExp(`(\\b(?:${escaped.join("|")})\\b)`, "g");
  const parts = heading.split(pattern);

  return parts.map((part, index) =>
    highlightedWords.includes(part) ? (
      <span key={`${part}-${index}`} className="text-[#e11d38]">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

/**
 * Builds the public URL for a 0-based frame index inside the given frames directory.
 */
function getFramePath(framesDir: string, index: number): string {
  const frameNumber = String(index + 1).padStart(4, "0");
  return `${framesDir}/frame_${frameNumber}.webp`;
}

/**
 * Clamps a numeric value between min and max bounds.
 */
function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Computes opacity [0, 1] and subtle vertical offset (px) for a scroll-synced narrative beat
 * given fade-in and fade-out progress windows. Pass fadeOutStart >= 1 to keep the beat visible.
 */
function computeBeatStyle(
  progress: number,
  fadeInStart: number,
  fadeInEnd: number,
  fadeOutStart: number,
  fadeOutEnd: number,
): { opacity: number; translateY: number } {
  let opacity = 1;
  let translateY = 0;

  if (progress < fadeInEnd) {
    const t = clamp(
      (progress - fadeInStart) / Math.max(fadeInEnd - fadeInStart, 0.0001),
      0,
      1,
    );
    opacity = t;
    translateY = (1 - t) * 18;
  } else if (progress > fadeOutStart && fadeOutStart < 1) {
    const t = clamp(
      (progress - fadeOutStart) / Math.max(fadeOutEnd - fadeOutStart, 0.0001),
      0,
      1,
    );
    opacity = 1 - t;
    translateY = -t * 14;
  }

  return { opacity, translateY };
}

/**
 * Applies computed opacity, translateY, and pointer-events to a beat overlay element directly
 * in the rAF loop to avoid React re-renders during scroll.
 */
function applyBeatElementStyle(
  el: HTMLDivElement | null,
  opacity: number,
  translateY: number,
): void {
  if (!el) return;
  el.style.opacity = opacity.toFixed(3);
  el.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0)`;
  el.style.pointerEvents = opacity > 0.15 ? "auto" : "none";
}

/**
 * Loads and decodes a single image frame, resolving with the HTMLImageElement or null on failure.
 */
function loadImageFrame(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = "async";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/**
 * Finds the nearest loaded frame index to the target index so scrubbing never flashes blank
 * while background frames are still streaming in.
 */
function findNearestLoadedFrame(
  frames: (HTMLImageElement | null)[],
  targetIndex: number,
): HTMLImageElement | null {
  if (frames[targetIndex]) return frames[targetIndex];

  for (let offset = 1; offset < frames.length; offset++) {
    const prev = targetIndex - offset;
    if (prev >= 0 && frames[prev]) return frames[prev];
    const next = targetIndex + offset;
    if (next < frames.length && frames[next]) return frames[next];
  }

  return null;
}

/**
 * Draws an image onto a 2D canvas using CSS object-fit: cover math to fill the viewport edge-to-edge.
 */
function drawCoverFrame(
  ctx: CanvasRenderingContext2D,
  canvas: HTMLCanvasElement,
  img: HTMLImageElement,
): void {
  const { width: cw, height: ch } = canvas;
  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  if (!cw || !ch || !iw || !ih) return;

  const scale = Math.max(cw / iw, ch / ih);
  const drawWidth = iw * scale;
  const drawHeight = ih * scale;
  const offsetX = (cw - drawWidth) / 2;
  const offsetY = (ch - drawHeight) / 2;

  ctx.clearRect(0, 0, cw, ch);
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

/**
 * Renders a full-viewport sticky HTML5 canvas that smoothly scrubs through a WebP image sequence
 * with keyframe-first progressive preloading, optional lazy IntersectionObserver activation,
 * and scroll-choreographed text beats.
 */
export default function ScrollSequenceCanvas({
  id,
  framesDir,
  totalFrames,
  ariaLabel,
  beats,
  heightClass = "h-[450vh]",
  showFilmFilter = false,
  showScrollHint = false,
  lazyLoad = false,
}: ScrollSequenceCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(
    Array(totalFrames).fill(null),
  );
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const lastDrawnFrameRef = useRef<HTMLImageElement | null>(null);
  const beatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [shouldPreload, setShouldPreload] = useState(!lazyLoad);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  // Trigger preloading for lazy sequences only when the user scrolls within 1200px of the section.
  useEffect(() => {
    if (!lazyLoad || shouldPreload) return;
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldPreload(true);
          observer.disconnect();
        }
      },
      { rootMargin: "1200px 0px" },
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [lazyLoad, shouldPreload]);

  // Sync canvas backing dimensions to viewport * capped DPR and redraw the active frame on resize.
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    /**
     * Resizes the canvas backing buffer for crisp HiDPI rendering and redraws the current frame.
     */
    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);

      const ctx = canvas.getContext("2d");
      const activeFrame =
        lastDrawnFrameRef.current ??
        findNearestLoadedFrame(
          framesRef.current,
          Math.round(currentProgressRef.current * (totalFrames - 1)),
        );

      if (ctx && activeFrame) {
        drawCoverFrame(ctx, canvas, activeFrame);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [totalFrames]);

  // Progressive keyframe-first preloader: loads frame 0 + evenly spaced keyframes immediately,
  // marks the scene ready, then backfills remaining frames in bounded concurrent batches.
  useEffect(() => {
    if (!shouldPreload) return;
    let cancelled = false;

    const keyframeIndices: number[] = [];
    const remainingIndices: number[] = [];

    for (let i = 0; i < totalFrames; i++) {
      if (i === 0 || i === totalFrames - 1 || i % KEYFRAME_STEP === 0) {
        keyframeIndices.push(i);
      } else {
        remainingIndices.push(i);
      }
    }

    /**
     * Loads a single frame by index and draws it immediately if it matches the current scroll position.
     */
    const loadAndStore = async (index: number) => {
      const img = await loadImageFrame(getFramePath(framesDir, index));
      if (cancelled || !img) return;

      framesRef.current[index] = img;

      const currentTargetIdx = Math.round(
        currentProgressRef.current * (totalFrames - 1),
      );
      if (index === currentTargetIdx || lastDrawnFrameRef.current === null) {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (canvas && ctx) {
          drawCoverFrame(ctx, canvas, img);
          lastDrawnFrameRef.current = img;
        }
      }
    };

    /**
     * Runs the two-phase preload: keyframes first for instant scrubbability, then background backfill.
     */
    const runPreload = async () => {
      let loadedKeyframes = 0;

      await Promise.all(
        keyframeIndices.map(async (idx) => {
          await loadAndStore(idx);
          if (!cancelled) {
            loadedKeyframes += 1;
            setLoadProgress(
              Math.round((loadedKeyframes / keyframeIndices.length) * 100),
            );
          }
        }),
      );

      if (cancelled) return;
      setIsReady(true);

      for (let i = 0; i < remainingIndices.length; i += BACKFILL_CONCURRENCY) {
        if (cancelled) return;
        const batch = remainingIndices.slice(i, i + BACKFILL_CONCURRENCY);
        await Promise.all(batch.map((idx) => loadAndStore(idx)));
      }
    };

    runPreload();

    return () => {
      cancelled = true;
    };
  }, [framesDir, shouldPreload, totalFrames]);

  // Scroll listener + rAF lerp loop to smoothly scrub frames and update text beats without re-renders.
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let rafId = 0;

    /**
     * Computes normalized [0, 1] scroll progress through the runway container.
     */
    const updateTargetProgress = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const progress = clamp(-rect.top / scrollableDistance, 0, 1);
      targetProgressRef.current = progress;
      if (showScrollHint) {
        setHasScrolled(progress > 0.015);
      }
    };

    /**
     * Smoothly interpolates toward targetProgress, redraws changed frames, and syncs overlay beats.
     */
    const tick = () => {
      const target = targetProgressRef.current;
      const current = currentProgressRef.current;
      const diff = target - current;

      if (prefersReducedMotion || Math.abs(diff) < 0.0004) {
        currentProgressRef.current = target;
      } else {
        currentProgressRef.current = current + diff * LERP_FACTOR;
      }

      const frameIndex = Math.round(
        currentProgressRef.current * (totalFrames - 1),
      );
      const nextFrame = findNearestLoadedFrame(framesRef.current, frameIndex);

      if (nextFrame && nextFrame !== lastDrawnFrameRef.current) {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (canvas && ctx) {
          drawCoverFrame(ctx, canvas, nextFrame);
          lastDrawnFrameRef.current = nextFrame;
        }
      }

      const p = currentProgressRef.current;
      beats.forEach((beat, idx) => {
        const style = computeBeatStyle(
          p,
          beat.fadeInStart,
          beat.fadeInEnd,
          beat.fadeOutStart,
          beat.fadeOutEnd,
        );
        applyBeatElementStyle(
          beatRefs.current[idx] ?? null,
          style.opacity,
          style.translateY,
        );
      });

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleY(${clamp(p, 0, 1).toFixed(4)})`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    updateTargetProgress();
    window.addEventListener("scroll", updateTargetProgress, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", updateTargetProgress);
      window.cancelAnimationFrame(rafId);
    };
  }, [beats, showScrollHint, totalFrames]);

  return (
    <section
      id={id}
      ref={containerRef}
      aria-label={ariaLabel}
      className={`relative w-full bg-neutral-950 ${heightClass}`}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className={
            showFilmFilter
              ? "block h-full w-full scale-[1.01] contrast-[1.08] saturate-[1.05] brightness-[0.94]"
              : "block h-full w-full"
          }
          aria-hidden="true"
        />

        {showFilmFilter && (
          <>
            {/* Radial vignette + fine SVG film grain to mask low-res frame compression */}
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(10,10,10,0.72)_100%)]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.065] mix-blend-overlay"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                backgroundRepeat: "repeat",
                backgroundSize: "180px 180px",
              }}
              aria-hidden="true"
            />
          </>
        )}

        {/* Soft bottom directional scrim for text legibility */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-neutral-950/20 to-neutral-950/30"
          aria-hidden="true"
        />

        {/* Scroll-choreographed editorial text overlays */}
        <div className="pointer-events-none absolute inset-0 z-10 mx-auto flex max-w-7xl flex-col justify-end px-6 pb-20 sm:px-12 sm:pb-24 lg:px-16">
          {beats.map((beat, idx) => {
            const alignmentClasses =
              beat.align === "right"
                ? "right-6 left-6 max-w-xl border-l border-stone-300/35 pl-5 sm:right-12 sm:left-auto sm:pl-7 lg:right-16"
                : beat.align === "center"
                  ? "inset-x-6 mx-auto max-w-4xl text-center sm:inset-x-12 lg:inset-x-16"
                  : beat.headingStyle === "hero"
                    ? "inset-x-6 max-w-4xl sm:inset-x-12 lg:inset-x-16"
                    : "inset-x-6 max-w-2xl border-l border-stone-300/35 pl-5 sm:inset-x-12 sm:pl-7 lg:inset-x-16";

            return (
              <div
                key={beat.id}
                ref={(el) => {
                  beatRefs.current[idx] = el;
                }}
                style={{ opacity: idx === 0 && beat.fadeInEnd === 0 ? 1 : 0 }}
                className={`absolute bottom-20 will-change-transform sm:bottom-24 ${alignmentClasses}`}
              >
                {beat.eyebrow && (
                  <p className="mb-3 font-display text-sm font-medium tracking-[0.14em] text-stone-300/90 uppercase sm:text-base">
                    {beat.eyebrow}
                  </p>
                )}

                {beat.heading && (
                  <h2
                    className={
                      beat.headingStyle === "hero"
                        ? `font-display text-4xl leading-[1.03] font-semibold tracking-[-0.03em] drop-shadow-sm sm:text-6xl lg:text-7xl ${beat.headingColorClass ?? "text-stone-50"}`
                        : `font-display text-2xl leading-[1.12] font-medium tracking-[-0.02em] sm:text-4xl ${beat.headingColorClass ?? "text-stone-50"}`
                    }
                  >
                    {renderHeadingWithHighlights(
                      beat.heading,
                      beat.highlightedWords,
                    )}
                  </h2>
                )}

                {beat.body && (
                  <p
                    className={`${
                      beat.heading ? "mt-4" : ""
                    } max-w-xl text-base leading-relaxed text-stone-200/90 sm:text-lg`}
                  >
                    {beat.body}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Minimal right-edge scroll progress hairline */}
        <div
          className="pointer-events-none absolute top-1/2 right-5 z-10 hidden h-28 w-px -translate-y-1/2 bg-white/15 sm:block lg:right-8"
          aria-hidden="true"
        >
          <div
            ref={progressBarRef}
            className="h-full w-full origin-top scale-y-0 bg-stone-100/85 will-change-transform"
          />
        </div>

        {/* Preloader overlay shown until initial keyframes are decoded */}
        {!lazyLoad && (
          <div
            className={`pointer-events-none fixed inset-0 z-20 flex flex-col items-center justify-center bg-neutral-950/85 backdrop-blur-xs transition-opacity duration-500 ${
              isReady ? "opacity-0" : "opacity-100"
            }`}
            aria-live="polite"
          >
            <div className="w-48 overflow-hidden rounded-full bg-white/15">
              <div
                className="h-0.5 bg-white transition-all duration-150 ease-out"
                style={{ width: `${loadProgress}%` }}
              />
            </div>
            <span className="mt-3 font-mono text-[11px] tracking-[0.22em] text-white/70 uppercase">
              Loading {loadProgress}%
            </span>
          </div>
        )}

        {/* Subtle scroll hint that fades away once the user starts scrolling */}
        {showScrollHint && (
          <div
            className={`pointer-events-none absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-2 transition-opacity duration-500 ${
              isReady && !hasScrolled ? "opacity-100" : "opacity-0"
            }`}
          >
            <span className="font-mono text-[10px] tracking-[0.28em] text-white/80 uppercase drop-shadow">
              Scroll
            </span>
            <div className="h-7 w-px overflow-hidden bg-white/25">
              <div className="h-1/2 w-full animate-pulse bg-white" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
