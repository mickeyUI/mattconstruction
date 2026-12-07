import Image from "next/image";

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
 * Renders the full-width Preconstruction section with copy on the left and photography on the right.
 */
export default function PreconstructionSection() {
  return (
    <section
      aria-labelledby="preconstruction-heading"
      className="relative z-10 w-full bg-neutral-950 px-4 pt-8 pb-28 sm:px-8 sm:pt-12 sm:pb-36 lg:px-12"
    >
      <div className="mx-auto max-w-[1680px]">
        <header className="mb-14 flex flex-col items-center px-3 text-center sm:mb-20">
          <h2
            id="preconstruction-heading"
            className="font-display text-4xl font-semibold tracking-[-0.03em] text-stone-50 sm:text-6xl lg:text-7xl"
          >
            Preconstruction
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-300 sm:text-lg">
            Empowering owners to make informed decisions—paving the way for
            smooth construction, creative solutions, and cost control.
          </p>
        </header>

        <div className="divide-y divide-white/10 border-y border-white/10">
          {PRECONSTRUCTION_ITEMS.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className="scroll-mt-24 py-12 sm:py-16"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
                {/* Left column: number, heading, quote, and details */}
                <div className="lg:col-span-6">
                  <span className="font-mono text-xs tracking-[0.16em] text-stone-500">
                    {item.number}
                  </span>
                  <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-0.02em] text-stone-50 sm:text-4xl">
                    {item.title}
                  </h3>
                  <p className="mt-4 border-l border-white/25 pl-4 text-base leading-relaxed font-medium text-stone-100 sm:text-lg">
                    {item.highlight}
                  </p>
                  <div className="mt-6 space-y-4 text-sm leading-relaxed text-stone-300/90 sm:text-base sm:leading-relaxed">
                    {item.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>
                </div>

                {/* Right column: discipline photography */}
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/10 bg-neutral-900 lg:col-span-6">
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
