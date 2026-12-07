import Link from "next/link";
import { notFound } from "next/navigation";
import ImageCarousel from "../../components/ImageCarousel";
import { PROJECTS, getProjectBySlug, type Project } from "../../data/projects";

/**
 * Generates static route params for all known projects at build time.
 */
export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

/**
 * Builds the ordered list of dossier specification rows available for a given project.
 */
function buildDossierSpecs(project: Project): { label: string; value: string }[] {
  const specs: { label: string; value: string }[] = [
    { label: "Location", value: project.location },
  ];

  if (project.owner) {
    specs.push({ label: "Owner", value: project.owner });
  }

  specs.push({
    label: project.slug === "waldorf-astoria-beverly-hills" ? "Design Architect" : "Architect",
    value: project.architect,
  });

  if (project.size) {
    specs.push({ label: "Project Size", value: project.size });
  }

  if (project.leedRating) {
    specs.push({ label: "Sustainability", value: project.leedRating });
  }

  if (project.photoCredit) {
    specs.push({ label: "Photography", value: project.photoCredit });
  }

  return specs;
}

/**
 * Splits an award string formatted as "YYYY | Title" into separate year and title parts.
 */
function parseAward(award: string): { year: string; title: string } {
  const parts = award.split("|");
  if (parts.length >= 2) {
    return {
      year: parts[0].trim(),
      title: parts.slice(1).join("|").trim(),
    };
  }
  return { year: "", title: award };
}

/**
 * Renders the full architectural case-study detail page for a project, including its
 * cross-fade image carousel, key metrics band, project dossier, narrative, and awards.
 */
export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = PROJECTS.findIndex((item) => item.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
  const dossierSpecs = buildDossierSpecs(project);

  return (
    <main className="min-h-screen bg-neutral-950 px-3 pt-20 pb-12 text-stone-100 sm:px-5 sm:pt-24 sm:pb-16 lg:px-6">
      <div className="mx-auto w-full max-w-[1800px]">
        {/* Near-full-width cross-fade gallery right below the navbar */}
        <ImageCarousel
          slides={project.gallery}
          ariaLabel={`${project.title} gallery`}
          sizes="(max-width: 1024px) 100vw, 96vw"
          className="aspect-[16/9] max-h-[82vh] w-full rounded-2xl border border-white/10 bg-neutral-900"
        />

        {/* Title, location, and category block below the carousel */}
        <header className="mt-8 flex flex-col justify-between gap-4 sm:mt-10 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-stone-400 uppercase">
              {project.location}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-stone-50 sm:text-6xl lg:text-7xl">
              {project.title}
            </h1>
          </div>

          <span className="w-fit shrink-0 rounded-full border border-white/15 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.16em] text-stone-300 uppercase">
            {project.category}
          </span>
        </header>

        {/* Key architectural metrics strip */}
        {project.highlights.length > 0 && (
          <section
            aria-label="Project highlights"
            className={`mt-8 grid grid-cols-2 border-t border-l border-white/10 bg-white/[0.02] ${
              project.highlights.length === 3
                ? "sm:grid-cols-3"
                : project.highlights.length === 4
                  ? "sm:grid-cols-2 lg:grid-cols-4"
                  : "sm:grid-cols-3 lg:grid-cols-5"
            }`}
          >
            {project.highlights.map((item) => (
              <div
                key={item.label}
                className="flex flex-col justify-between border-r border-b border-white/10 p-5 sm:p-7"
              >
                <span className="font-display text-2xl font-semibold tracking-[-0.02em] text-stone-50 tabular-nums sm:text-3xl lg:text-4xl">
                  {item.value}
                </span>
                <span className="mt-2 font-mono text-[11px] tracking-[0.16em] text-stone-400 uppercase">
                  {item.label}
                </span>
              </div>
            ))}
          </section>
        )}

        {/* 12-column editorial dossier + narrative */}
        <section className="mt-14 grid grid-cols-1 gap-12 border-t border-white/10 pt-12 lg:mt-20 lg:grid-cols-12 lg:gap-16 lg:pt-16">
          {/* Left sticky dossier */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-10">
              <h2 className="font-mono text-xs tracking-[0.18em] text-stone-400 uppercase">
                Project Dossier
              </h2>
              <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
                {dossierSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                  >
                    <dt className="shrink-0 font-mono text-[11px] tracking-[0.16em] text-stone-400 uppercase">
                      {spec.label}
                    </dt>
                    <dd className="text-sm font-medium text-stone-100 sm:text-right sm:text-base">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </aside>

          {/* Right narrative chapters */}
          <div className="lg:col-span-8">
            <p className="font-display text-2xl leading-[1.35] font-normal tracking-[-0.015em] text-stone-100 sm:text-3xl">
              {project.lead}
            </p>

            <div className="mt-10 space-y-10 border-t border-white/10 pt-10 sm:mt-12 sm:space-y-12 sm:pt-12">
              {project.narrative.map((section, index) => (
                <article
                  key={section.heading}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-8"
                >
                  <div className="sm:col-span-4">
                    <span className="font-mono text-[11px] tracking-[0.16em] text-stone-500 uppercase">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-1.5 font-display text-xl font-semibold tracking-[-0.01em] text-stone-50">
                      {section.heading}
                    </h3>
                  </div>
                  <p className="text-base leading-relaxed text-stone-300 sm:col-span-8 sm:text-lg">
                    {section.body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Awards & Recognition plaque grid */}
        {project.awards.length > 0 && (
          <section className="mt-16 border-t border-white/10 pt-12 sm:mt-20 sm:pt-14">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="font-mono text-xs tracking-[0.18em] text-stone-400 uppercase">
                Awards &amp; Recognition
              </h2>
              <span className="font-mono text-xs tracking-[0.16em] text-stone-500 tabular-nums uppercase">
                {project.awards.length} Honors
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.awards.map((award) => {
                const { year, title } = parseAward(award);
                return (
                  <div
                    key={award}
                    className="flex flex-col justify-between border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-white/20"
                  >
                    {year && (
                      <span className="font-mono text-xs tracking-[0.18em] text-stone-400 tabular-nums">
                        {year}
                      </span>
                    )}
                    <p className="mt-3 text-base leading-snug font-medium text-stone-100">
                      {title}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Next project navigation footer */}
        <footer className="mt-16 border-t border-white/10 pt-10 sm:mt-24 sm:pt-12">
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex flex-col justify-between gap-4 border border-white/10 bg-white/[0.02] p-7 transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.04] sm:flex-row sm:items-center sm:p-10"
          >
            <div>
              <span className="font-mono text-[11px] tracking-[0.18em] text-stone-400 uppercase">
                Next Project &mdash; {nextProject.category}
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-stone-50 sm:text-4xl">
                {nextProject.title}
              </h3>
            </div>
            <span className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-stone-200 uppercase transition-transform duration-300 group-hover:translate-x-1">
              <span>View Case Study</span>
              <span aria-hidden="true">&rarr;</span>
            </span>
          </Link>
        </footer>
      </div>
    </main>
  );
}
