"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const MANIFESTO_WORDS =
  "We believe buildings are the signature of a civilization.".split(" ");

const CORE_VALUES = [
  {
    number: "01",
    label: "Integrity",
    statement:
      "Honest budgets, transparent communication, and standing behind every commitment on every site.",
  },
  {
    number: "02",
    label: "Collaboration",
    statement:
      "A win-win partnership uniting owners, architects, engineers, and trades around one shared vision.",
  },
  {
    number: "03",
    label: "Craft",
    statement:
      "Obsessive attention to architectural detail, tolerances, and finish quality that endures for generations.",
  },
  {
    number: "04",
    label: "Curiosity",
    statement:
      "Asking better questions early—exploring constructibility, materials, and smarter ways to build.",
  },
  {
    number: "05",
    label: "Innovation",
    statement:
      "Leveraging 4D BIM, VDC coordination, and emerging methods to solve complex structural challenges.",
  },
  {
    number: "06",
    label: "Leadership",
    statement:
      "Empowering great builders and great people to take ownership and elevate the industry.",
  },
];

/**
 * Clamps a numeric value between min and max bounds.
 */
function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

const VALUE_CYCLE_MS = 2000;
const CLICK_PAUSE_MS = 6 * 60 * 1000; // 6 minutes

/**
 * Renders the closing Mission & Vision chapter featuring a scroll-illuminated manifesto
 * over architectural photography, Mission/Vision editorial blocks, and the 6 Core Values.
 */
export default function MissionVisionSection() {
  const [activeValueIndex, setActiveValueIndex] = useState(0);
  const [isValuesPaused, setIsValuesPaused] = useState(false);
  const pauseTimerRef = useRef<number | null>(null);
  const manifestoRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const subcopyRef = useRef<HTMLParagraphElement>(null);
  const bgImageRef = useRef<HTMLDivElement>(null);

  // Auto-advance the active Foundational Value every 2 seconds unless paused by click or reduced-motion.
  useEffect(() => {
    if (isValuesPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      setActiveValueIndex((prev) => (prev + 1) % CORE_VALUES.length);
    }, VALUE_CYCLE_MS);

    return () => window.clearTimeout(timer);
  }, [activeValueIndex, isValuesPaused]);

  // Clear any pending 6-minute resume timer on unmount.
  useEffect(() => {
    return () => {
      if (pauseTimerRef.current !== null) {
        window.clearTimeout(pauseTimerRef.current);
      }
    };
  }, []);

  /**
   * Locks onto the clicked Foundational Value and pauses auto-cycling for 6 minutes.
   */
  const handleSelectValue = (index: number) => {
    setActiveValueIndex(index);
    setIsValuesPaused(true);

    if (pauseTimerRef.current !== null) {
      window.clearTimeout(pauseTimerRef.current);
    }

    pauseTimerRef.current = window.setTimeout(() => {
      setIsValuesPaused(false);
      pauseTimerRef.current = null;
    }, CLICK_PAUSE_MS);
  };

  // Drive word-by-word illumination and subtle background scale directly via rAF on scroll.
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let rafId = 0;

    /**
     * Updates each manifesto word's opacity, supporting subcopy, and subtle image zoom from scroll.
     */
    const updateManifesto = () => {
      const container = manifestoRef.current;
      if (!container) return;

      if (prefersReducedMotion) {
        wordRefs.current.forEach((el) => {
          if (el) el.style.opacity = "1";
        });
        if (subcopyRef.current) subcopyRef.current.style.opacity = "1";
        return;
      }

      const rect = container.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = clamp(-rect.top / scrollable, 0, 1);
      const wordSpan = 0.72 / MANIFESTO_WORDS.length;

      wordRefs.current.forEach((el, idx) => {
        if (!el) return;
        const start = idx * wordSpan;
        const t = clamp((progress - start) / (wordSpan * 1.6), 0, 1);
        el.style.opacity = (0.18 + t * 0.82).toFixed(3);
      });

      if (subcopyRef.current) {
        const subT = clamp((progress - 0.68) / 0.22, 0, 1);
        subcopyRef.current.style.opacity = subT.toFixed(3);
        subcopyRef.current.style.transform = `translate3d(0, ${((1 - subT) * 14).toFixed(1)}px, 0)`;
      }

      if (bgImageRef.current) {
        const scale = 1.08 - progress * 0.08;
        bgImageRef.current.style.transform = `scale(${scale.toFixed(4)})`;
      }
    };

    /**
     * Schedules a single rAF update on scroll events.
     */
    const onScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateManifesto);
    };

    updateManifesto();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="mission"
      aria-labelledby="mission-vision-heading"
      className="relative z-10 w-full scroll-mt-20 bg-neutral-950"
    >
      {/* Part 1: Scroll-Illuminated Manifesto over AMMP photography */}
      <div ref={manifestoRef} className="relative h-[190vh] w-full">
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
          <div
            ref={bgImageRef}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src="/about/signature-civilization.jpg"
              alt="Academy Museum of Motion Pictures built by MATT Construction"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>

          <div
            className="pointer-events-none absolute inset-0 bg-neutral-950/72"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-neutral-950 via-transparent to-neutral-950"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto max-w-5xl px-6 text-center sm:px-12">
            <p className="mb-5 font-mono text-xs tracking-[0.2em] text-[#e11d38] uppercase">
              Mission &amp; Vision
            </p>
            <h2
              id="mission-vision-heading"
              className="font-display text-4xl leading-[1.08] font-semibold tracking-[-0.03em] text-stone-50 sm:text-6xl lg:text-7xl"
            >
              {MANIFESTO_WORDS.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  ref={(el) => {
                    wordRefs.current[idx] = el;
                  }}
                  style={{ opacity: 0.18 }}
                  className="mr-[0.26em] inline-block transition-opacity duration-75"
                >
                  {word}
                </span>
              ))}
            </h2>
            <p
              ref={subcopyRef}
              style={{ opacity: 0 }}
              className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-red-400 will-change-transform sm:text-xl"
            >
              Buildings tell our history and our purpose. They are symbols of
              our highest-reaching achievements and tangibly articulate who we
              are and what we stand for.
            </p>
          </div>
        </div>
      </div>

      {/* Part 2: Mission & Vision editorial blocks + Core Values */}
      <div className="mx-auto max-w-[1680px] px-4 pt-12 pb-28 sm:px-8 sm:pt-16 sm:pb-36 lg:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Mission Card */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            className="flex flex-col justify-between border border-white/10 bg-neutral-900/50"
          >
            <div className="p-7 sm:p-10 lg:p-12">
              <span className="font-mono text-xs tracking-[0.18em] text-stone-400 uppercase">
                Our Mission
              </span>
              <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-stone-50 sm:text-4xl">
                Great <span className="text-[#e11d38]">Builders</span>, Great{" "}
                <span className="text-[#e11d38]">Leaders</span>, Great{" "}
                <span className="text-[#e11d38]">People</span>
              </h3>
              <p className="mt-5 text-base leading-relaxed text-stone-300/90 sm:text-lg">
                In our early years, we were a family-owned business dedicated to
                collaboration and integrity. Now, more than 30 years later, our
                guiding principle hasn&rsquo;t changed. We strive to build a
                company of great builders, great leaders and great people.
              </p>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden border-t border-white/10">
              <Image
                src="/about/mission-broad.jpg"
                alt="The Broad museum architectural facade"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
          </motion.article>

          {/* Vision Card */}
          <motion.article
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ delay: 0.12 }}
            className="flex flex-col justify-between border border-white/10 bg-neutral-900/50"
          >
            <div className="p-7 sm:p-10 lg:p-12">
              <span className="font-mono text-xs tracking-[0.18em] text-stone-400 uppercase">
                Our Vision
              </span>
              <h3 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] text-stone-50 sm:text-4xl">
                We Aim to <span className="text-[#e11d38]">Inspire</span> the
                World
              </h3>
              <p className="mt-5 text-base leading-relaxed text-stone-300/90 sm:text-lg">
                With every project, we push the front edge of what is possible in
                construction. Our vision is to evolve the construction industry
                and inspire the world through buildings that elevate society.
              </p>
            </div>
            <div className="relative aspect-[16/10] w-full overflow-hidden border-t border-white/10">
              <Image
                src="/about/vision-progress.jpg"
                alt="Architectural construction progress at MATT"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
          </motion.article>
        </div>

        {/* Core Values Interactive Typographic Stage */}
        <div className="mt-20 border-t border-white/10 pt-14 sm:mt-28 sm:pt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono text-xs tracking-[0.18em] text-stone-400 uppercase">
                Foundational Values
              </span>
              <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-stone-50 sm:text-4xl">
                At MATT, you are family.
              </h3>
            </div>
            <p className="max-w-sm text-sm text-stone-400 sm:text-right sm:text-base">
              Hover or click a principle to focus on what guides every site.
            </p>
          </div>

          {/* Fluid, unboxed display-type composition */}
          <div className="mt-12 flex flex-wrap items-baseline gap-x-8 gap-y-5 sm:mt-16 sm:gap-x-12 sm:gap-y-7">
            {CORE_VALUES.map((value, idx) => {
              const isActive = idx === activeValueIndex;

              return (
                <button
                  key={value.label}
                  type="button"
                  onMouseEnter={() => setActiveValueIndex(idx)}
                  onFocus={() => setActiveValueIndex(idx)}
                  onClick={() => handleSelectValue(idx)}
                  aria-pressed={isActive}
                  className={`group relative cursor-pointer text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-200 ${
                    isActive
                      ? "text-red-500"
                      : "text-stone-500/55 hover:text-stone-200"
                  }`}
                >
                  <span
                    className={`mr-1.5 align-super font-mono text-[11px] tracking-[0.14em] transition-colors ${
                      isActive
                        ? "text-red-400"
                        : "text-stone-500 group-hover:text-stone-300"
                    }`}
                  >
                    {value.number}
                  </span>
                  <span className="font-display text-3xl font-semibold tracking-[-0.03em] sm:text-5xl lg:text-6xl">
                    {value.label}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="active-value-underline"
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="mt-2 block h-px w-full bg-red-500"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active principle readout */}
          <div className="mt-10 border-t border-white/10 pt-6 sm:mt-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={CORE_VALUES[activeValueIndex].label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
              >
                <span className="font-mono text-xs tracking-[0.18em] text-red-400 uppercase">
                  {CORE_VALUES[activeValueIndex].number} —{" "}
                  {CORE_VALUES[activeValueIndex].label}
                </span>
                <p className="max-w-2xl text-base leading-relaxed text-stone-200 sm:text-lg">
                  {CORE_VALUES[activeValueIndex].statement}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
