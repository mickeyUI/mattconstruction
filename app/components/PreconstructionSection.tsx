"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef } from "react";

interface PreconstructionItem {
  number: string;
  id: string;
  title: string;
  highlight: string;
  image: string;
  paragraphs: string[];
}

const PRECONSTRUCTION_ITEMS: PreconstructionItem[] = [
  {
    number: "01",
    id: "estimating",
    title: "Estimating",
    highlight:
      "Proprietary budgeting tools + historical data that go well beyond on-screen takeoffs.",
    image: "/preconstruction/estimating.jpg",
    paragraphs: [
      "We stand by our numbers, because we stand by our numbers team. For us, estimating isn’t about plugging data into a spreadsheet based on a rendering. Our estimators draw from our vast historical database and bring decades of engineering and project management experience to the table.",
      "They also know how to dissect and analyze structural, building envelope and MEP systems to preserve the client’s vision and keep it well within the project’s scope. Ongoing, dynamic dialogue with the owner and design team leads to an estimate range firmly rooted in a realistic building plan and a sound budget.",
    ],
  },
  {
    number: "02",
    id: "constructibility-reviews",
    title: "Constructibility Reviews",
    highlight: "Innovative ways to maintain scope, schedule and budget.",
    image: "/preconstruction/constructibility-reviews.jpg",
    paragraphs: [
      "We explore all possible means and methods of tackling a project through rigorous constructability reviews. We verify components’ compatibility with site access constraints and undertake a thorough analysis of sequence of work, tolerance requirements, material availability and schedule timeframes.",
      "This offers clients the right choices, freeing them up to spend their money on their priorities and empowering them to choose value elsewhere.",
    ],
  },
  {
    number: "03",
    id: "value-engineering",
    title: "Value Engineering",
    highlight:
      "Cost-effective methods and materials save money, enhance critical design elements and improve value.",
    image: "/preconstruction/value-engineering.jpg",
    paragraphs: [
      "We focus on adding high value without adding high cost. Through a creative investigation of cost-effective methods and materials, we strive to support or enhance critical elements of the design.",
      "We provide the owner and architect with cost-saving alternative systems, materials and methods of construction, optimizing the project value in alignment with the owner’s objectives.",
    ],
  },
  {
    number: "04",
    id: "scheduling",
    title: "Scheduling",
    highlight: "100% on time or sooner.",
    image: "/preconstruction/scheduling.jpg",
    paragraphs: [
      "We pride ourselves on accurate sequencing and scheduling from the earliest phases through to completion. To keep on track throughout the process, our communication software updates the design and subcontractor teams in real-time with progress on submittals, deliveries and availability of crews for on-site work and installation.",
      "Critical path scheduling, 4D BIM technology and regular two-week look-aheads bolster our success in achieving our scheduling goals. Overseeing the day-to-day details of on-site operations and foreseeing potential challenges well in advance minimizes overtime and inefficiencies.",
    ],
  },
  {
    number: "05",
    id: "subcontracting-and-bidding",
    title: "Subcontracting & Bidding",
    highlight:
      "Attracting, selecting and retaining the best available trades for the job.",
    image: "/preconstruction/subcontracting-and-bidding.jpg",
    paragraphs: [
      "MATT enjoys the privilege of drawing from an elite network within the trades. We’ve cultivated many of these partnerships over decades, so we know how to find the best fit for each project. Before they’re selected, our subcontractors undergo extensive evaluations, annual requalification, and assessments of their financial strength and safety records.",
      "MATT’s comprehensive, concise bid packages go beyond communicating scope, schedule, cost, quality and relationship to other trades—addressing every detail to generate reliable bids, eliminate contingencies, and yield the best value at the lowest cost.",
    ],
  },
];

/**
 * Clamps a numeric value between min and max bounds.
 */
function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Computes a smooth bell-curve focus factor [0, 1] that peaks at 1 when the element's
 * center aligns with the viewport center and eases back toward 0 above and below.
 */
function computeCenterFocus(rect: DOMRect, viewportHeight: number): number {
  const rowCenter = rect.top + rect.height * 0.5;
  const viewportCenter = viewportHeight * 0.5;
  const maxDistance = viewportHeight * 0.65;
  const normalized = clamp(
    1 - Math.abs(rowCenter - viewportCenter) / Math.max(maxDistance, 1),
    0,
    1,
  );
  // Smoothstep easing for a fluid peak at the center of the viewport.
  return normalized * normalized * (3 - 2 * normalized);
}

/**
 * Renders the full-width Preconstruction section where each row's text lines lift/scale
 * and its image scales up as it approaches the viewport center, then eases back down.
 */
export default function PreconstructionSection() {
  const rowRefs = useRef<(HTMLElement | null)[]>([]);
  const textLineRefs = useRef<(HTMLElement | null)[][]>(
    PRECONSTRUCTION_ITEMS.map(() => []),
  );
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  // Drive per-row text line lift/scale and image scale directly via rAF on scroll.
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let rafId = 0;

    /**
     * Updates each Preconstruction row's text lines and image transform based on viewport center focus.
     */
    const updateRows = () => {
      const viewportHeight = window.innerHeight;

      rowRefs.current.forEach((row, rowIdx) => {
        if (!row) return;

        if (prefersReducedMotion) {
          (textLineRefs.current[rowIdx] ?? []).forEach((lineEl) => {
            if (!lineEl) return;
            lineEl.style.opacity = "1";
            lineEl.style.transform = "none";
          });
          const imgEl = imageRefs.current[rowIdx];
          if (imgEl) {
            imgEl.style.opacity = "1";
            imgEl.style.transform = "scale(1)";
          }
          return;
        }

        const rect = row.getBoundingClientRect();
        const focus = computeCenterFocus(rect, viewportHeight);

        const lines = textLineRefs.current[rowIdx] ?? [];
        lines.forEach((lineEl, lineIdx) => {
          if (!lineEl) return;
          // Slight stagger per line so heading, quote, and paragraphs cascade smoothly.
          const lineFocus = clamp(focus * (1.06 - lineIdx * 0.04), 0, 1);
          const liftY = -(lineFocus * 10);
          const scale = 1 + lineFocus * 0.04;
          const opacity = 0.48 + lineFocus * 0.52;

          lineEl.style.opacity = opacity.toFixed(3);
          lineEl.style.transform = `translate3d(0, ${liftY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        });

        const imgEl = imageRefs.current[rowIdx];
        if (imgEl) {
          const imgScale = 0.93 + focus * 0.09;
          const imgOpacity = 0.55 + focus * 0.45;
          imgEl.style.opacity = imgOpacity.toFixed(3);
          imgEl.style.transform = `scale(${imgScale.toFixed(4)})`;
        }
      });
    };

    /**
     * Schedules a single rAF pass on scroll or resize events.
     */
    const scheduleUpdate = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateRows);
    };

    updateRows();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  /**
   * Registers a text line DOM node for a specific row and line slot.
   */
  const setLineRef =
    (rowIdx: number, lineIdx: number) => (el: HTMLElement | null) => {
      if (!textLineRefs.current[rowIdx]) {
        textLineRefs.current[rowIdx] = [];
      }
      textLineRefs.current[rowIdx][lineIdx] = el;
    };

  return (
    <section
      id="preconstruction"
      aria-labelledby="preconstruction-heading"
      className="relative z-10 w-full scroll-mt-20 bg-neutral-950 px-4 pt-8 pb-28 sm:px-8 sm:pt-12 sm:pb-36 lg:px-12"
    >
      <div className="mx-auto max-w-[1680px]">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          className="mb-14 flex flex-col items-center px-3 text-center sm:mb-20"
        >
          <h2
            id="preconstruction-heading"
            className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#e11d38] sm:text-6xl lg:text-7xl"
          >
            Preconstruction
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-300 sm:text-lg">
            Empowering owners to make informed decisions—paving the way for
            smooth construction, creative solutions, and cost control.
          </p>
        </motion.header>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {PRECONSTRUCTION_ITEMS.map((item, rowIdx) => (
            <article
              key={item.id}
              id={item.id}
              ref={(el) => {
                rowRefs.current[rowIdx] = el;
              }}
              className="scroll-mt-24 py-14 sm:py-20"
            >
              <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
                {/* Left column: number, heading, quote, and details with scroll-driven lift & scale */}
                <div className="lg:col-span-6">
                  <span
                    ref={setLineRef(rowIdx, 0)}
                    className="inline-block origin-left font-mono text-xs tracking-[0.16em] text-red-400 will-change-transform"
                  >
                    {item.number}
                  </span>
                  <h3
                    ref={setLineRef(rowIdx, 1)}
                    className="mt-2 origin-left font-display text-3xl font-semibold tracking-[-0.02em] text-stone-50 will-change-transform sm:text-4xl"
                  >
                    {item.title}
                  </h3>
                  <p
                    ref={setLineRef(rowIdx, 2)}
                    className="mt-4 origin-left border-l-2 border-red-500/70 pl-4 text-base leading-relaxed font-medium text-stone-100 will-change-transform sm:text-lg"
                  >
                    {item.highlight}
                  </p>
                  <div className="mt-6 space-y-4 text-sm leading-relaxed text-stone-300/90 sm:text-base sm:leading-relaxed">
                    {item.paragraphs.map((paragraph, pIdx) => (
                      <p
                        key={pIdx}
                        ref={setLineRef(rowIdx, 3 + pIdx)}
                        className="origin-left will-change-transform"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>

                {/* Right column: discipline photography that scales up toward viewport center */}
                <div
                  ref={(el) => {
                    imageRefs.current[rowIdx] = el;
                  }}
                  className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-neutral-950 will-change-transform lg:col-span-6"
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/35 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
