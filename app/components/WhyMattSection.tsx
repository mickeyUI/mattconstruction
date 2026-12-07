"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";

interface WhyPillar {
  id: string;
  title: string;
  image: string;
  paragraphs: string[];
}

const WHY_PILLARS: WhyPillar[] = [
  {
    id: "cost-control",
    title: "Cost Control",
    image: "/why/cost-control.webp",
    paragraphs: [
      "We help to create reports on constructability and feasibility. Our comprehensive estimates also reflect available lower-price options, and we provide possible cost impacts and savings on a line item breakdown.",
      "This frees our designers and clients to focus the budget on what’s critical to them.",
    ],
  },
  {
    id: "subcontractor-selection",
    title: "Subcontractor Selection",
    image: "/why/subcontractor-selection.webp",
    paragraphs: [
      "Assembling the most talented and best-matched management team and subcontractor bid list for each project is another top priority during preconstruction. We draw from a pool of subcontractors that we’ve nurtured over decades.",
      "We also continuously require recertification to ensure that our subcontractors’ qualifications are current and superior.",
    ],
  },
  {
    id: "technology",
    title: "Technology",
    image: "/why/technology.webp",
    paragraphs: [
      "Technology is reshaping the design field and what can be accomplished on a jobsite. We take full advantage of Building Information Modeling (BIM) to virtually construct interactive images of a project before we begin any in-the-ground efforts. Early 3D and 4D modeling enables us to sequence work appropriately, navigate site logistics, communicate with the design team and subcontractors, check for any potential systems conflicts and model the structural systems for fabrication.",
    ],
  },
  {
    id: "self-performance",
    title: "Self Performance",
    image: "/why/200721_MATT_Woodley2-1-1024x532.webp",
    paragraphs: [
      "Where necessary or appropriate, MATT can self-perform several categories of construction, including structural and architectural concrete, framing and general labor. We only advocate for self-performing after a detailed analysis of competitive bids to ensure the best possible price. Some benefits of using our own forces include direct control of quality and flexibility in the face of changing conditions or needs.",
    ],
  },
  {
    id: "delivery",
    title: "Delivery",
    image: "/why/delivery.webp",
    paragraphs: [
      "Our delivery methods range from construction-manager-at-risk, to lump-sum, to Integrated Project Delivery, to design-build.",
      "We approach each case with a win-win vision for partnership and collaboration to shepherd our projects to fruitful completion.",
    ],
  },
];

/**
 * Renders the interactive Apple-style Why MATT accordion-pill and synced visual showcase.
 */
export default function WhyMattSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="why-matt"
      aria-labelledby="why-matt-heading"
      className="relative z-10 w-full scroll-mt-20 bg-neutral-950 px-4 pt-8 pb-28 sm:px-8 sm:pt-12 sm:pb-36 lg:px-12"
    >
      <div className="mx-auto max-w-[1680px]">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          className="mb-10 flex flex-col items-center px-3 text-center sm:mb-14"
        >
          <h2
            id="why-matt-heading"
            className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#e11d38] sm:text-6xl lg:text-7xl"
          >
            Why MATT
          </h2>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.15 }}
          className="grid w-full grid-cols-1 items-center gap-8 border border-white/10 bg-neutral-900/60 p-5 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-12"
        >
          {/* Left column: expandable pill stack */}
          <div className="flex flex-col items-start gap-3 lg:col-span-4">
              {WHY_PILLARS.map((pillar, index) => {
                const isActive = index === activeIndex;

                return (
                  <motion.div
                    layout
                    key={pillar.id}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className={`w-full overflow-hidden border transition-colors duration-300 ${
                      isActive
                        ? "border-white/20 bg-white/[0.08]"
                        : "w-fit border-white/12 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.08]"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-expanded={isActive}
                      className={`flex w-full cursor-pointer items-center gap-3 text-left transition-colors ${
                        isActive ? "px-6 pt-5 pb-2" : "px-4 py-2.5 pr-5"
                      }`}
                    >
                      {!isActive && (
                        <span
                          className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-white/30 text-stone-200"
                          aria-hidden="true"
                        >
                          <svg
                            width="10"
                            height="10"
                            viewBox="0 0 10 10"
                            fill="none"
                          >
                            <path
                              d="M5 1.5V8.5M1.5 5H8.5"
                              stroke="currentColor"
                              strokeWidth="1.4"
                              strokeLinecap="round"
                            />
                          </svg>
                        </span>
                      )}
                      <span
                        className={`font-display font-medium tracking-[-0.01em] transition-colors ${
                          isActive
                            ? "text-lg text-red-500 sm:text-xl"
                            : "text-sm text-stone-50 sm:text-base"
                        }`}
                      >
                        {pillar.title}
                      </span>
                    </button>

                    {/* Smooth Motion accordion expansion for the active pillar description */}
                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-3 px-6 pt-1 pb-6 text-sm leading-relaxed text-stone-300 sm:text-[15px]">
                            {pillar.paragraphs.map((paragraph, pIdx) => (
                              <p key={pIdx}>{paragraph}</p>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
          </div>

          {/* Right column: synced crossfading image showcase */}
          <div className="relative min-h-[420px] w-full overflow-hidden border border-white/10 bg-neutral-950 sm:min-h-[540px] lg:col-span-8 lg:min-h-[680px]">
            {WHY_PILLARS.map((pillar, index) => {
              const isActive = index === activeIndex;

              return (
                <div
                  key={pillar.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-all duration-700 ease-out ${
                    isActive
                      ? "scale-100 opacity-100"
                      : "pointer-events-none scale-[1.03] opacity-0"
                  }`}
                >
                  <Image
                    src={pillar.image}
                    alt={pillar.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-cover"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-neutral-950/20"
                    aria-hidden="true"
                  />
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
