"use client";

import { useEffect, useRef, useState } from "react";
import type { ProjectHighlight } from "../data/projects";

interface ParsedMetric {
  isNumeric: boolean;
  target: number;
  hasComma: boolean;
  decimals: number;
  suffix: string;
  raw: string;
}

/**
 * Parses a highlight value string into numeric count-up parameters when it represents
 * a single leading number (e.g. "415,000 SF", "33%", "15 Levels") rather than a ratio or word.
 */
function parseMetricValue(raw: string): ParsedMetric {
  const match = raw.trim().match(/^([\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) {
    return { isNumeric: false, target: 0, hasComma: false, decimals: 0, suffix: "", raw };
  }

  const numPart = match[1];
  const suffix = match[2] ?? "";

  // Do not animate ratios such as "2:1".
  if (suffix.startsWith(":")) {
    return { isNumeric: false, target: 0, hasComma: false, decimals: 0, suffix: "", raw };
  }

  const hasComma = numPart.includes(",");
  const decimalPart = numPart.split(".")[1];
  const decimals = decimalPart ? decimalPart.length : 0;
  const target = Number(numPart.replace(/,/g, ""));

  if (!Number.isFinite(target)) {
    return { isNumeric: false, target: 0, hasComma: false, decimals: 0, suffix: "", raw };
  }

  return { isNumeric: true, target, hasComma, decimals, suffix, raw };
}

/**
 * Formats an animated numeric value to match the original comma and decimal styling.
 */
function formatAnimatedMetric(current: number, parsed: ParsedMetric): string {
  if (!parsed.isNumeric) return parsed.raw;

  const rounded =
    parsed.decimals > 0 ? Number(current.toFixed(parsed.decimals)) : Math.round(current);

  const formattedNumber = parsed.hasComma
    ? rounded.toLocaleString("en-US", {
        minimumFractionDigits: parsed.decimals,
        maximumFractionDigits: parsed.decimals,
      })
    : parsed.decimals > 0
      ? rounded.toFixed(parsed.decimals)
      : String(rounded);

  return `${formattedNumber}${parsed.suffix}`;
}

/**
 * Renders the enlarged project key-metrics strip with a scroll-triggered
 * count-up animation from 0 for numeric values.
 */
export default function ProjectHighlights({
  highlights,
}: {
  highlights: ProjectHighlight[];
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [animProgress, setAnimProgress] = useState(0);

  // Trigger the count-up animation once when the highlights grid enters the viewport.
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    let observer: IntersectionObserver | null = null;
    const rafId = requestAnimationFrame(() => {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setHasEntered(true);
            observer?.disconnect();
          }
        },
        { threshold: 0.25 },
      );

      observer.observe(node);
    });

    return () => {
      cancelAnimationFrame(rafId);
      observer?.disconnect();
    };
  }, []);

  // Animate progress from 0 to 1 using an ease-out cubic curve once visible.
  useEffect(() => {
    if (!hasEntered) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const raf = requestAnimationFrame(() => setAnimProgress(1));
      return () => cancelAnimationFrame(raf);
    }

    const durationMs = 1100;
    let startTime: number | null = null;
    let rafId = 0;

    /**
     * Advances the cubic ease-out progress value each animation frame until complete.
     */
    const step = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;
      const linear = Math.min((timestamp - startTime) / durationMs, 1);
      const eased = 1 - Math.pow(1 - linear, 3);
      setAnimProgress(eased);

      if (linear < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [hasEntered]);

  if (highlights.length === 0) return null;

  const gridColsClass =
    highlights.length === 3
      ? "sm:grid-cols-3"
      : highlights.length === 4
        ? "sm:grid-cols-2 lg:grid-cols-4"
        : "sm:grid-cols-3 lg:grid-cols-5";

  return (
    <section
      ref={sectionRef}
      aria-label="Project highlights"
      className={`mt-10 grid grid-cols-1 gap-3 sm:gap-4 ${gridColsClass}`}
    >
      {highlights.map((item) => {
        const parsed = parseMetricValue(item.value);
        const displayValue = parsed.isNumeric
          ? formatAnimatedMetric(parsed.target * animProgress, parsed)
          : item.value;

        return (
          <div
            key={item.label}
            className="relative flex min-h-[140px] items-center justify-center bg-white/[0.03] py-10 transition-colors duration-300 hover:bg-white/[0.06] sm:min-h-[170px] sm:py-12"
          >
            <span className="absolute top-3 left-3 font-mono text-xs tracking-[0.16em] text-stone-400 uppercase">
              {item.label}
            </span>
            <span className="font-display text-3xl leading-none font-semibold tracking-[-0.025em] text-stone-50 tabular-nums sm:text-4xl lg:text-5xl">
              {displayValue}
            </span>
          </div>
        );
      })}
    </section>
  );
}
