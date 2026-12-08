import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import ImageCarousel from "../../components/ImageCarousel";
import ProjectHighlights from "../../components/ProjectHighlights";
import ScrollToTopInstant from "../../components/ScrollToTopInstant";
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
function buildDossierSpecs(
  project: Project,
): { label: string; value: string }[] {
  const specs: { label: string; value: string }[] = [
    { label: "Location", value: project.location },
  ];

  if (project.owner) {
    specs.push({ label: "Owner", value: project.owner });
  }

  specs.push({
    label:
      project.slug === "waldorf-astoria-beverly-hills"
        ? "Design Architect"
        : "Architect",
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
 * Groups formatted award strings ("YYYY | Title") by year while preserving input order.
 */
function groupAwardsByYear(
  awards: string[],
): { year: string; titles: string[] }[] {
  const groups: { year: string; titles: string[] }[] = [];
  const indexByYear = new Map<string, number>();

  for (const award of awards) {
    const parts = award.split("|");
    const year = parts.length >= 2 ? parts[0].trim() : "Honors";
    const title = parts.length >= 2 ? parts.slice(1).join("|").trim() : award;

    const existingIdx = indexByYear.get(year);
    if (existingIdx !== undefined) {
      groups[existingIdx].titles.push(title);
    } else {
      indexByYear.set(year, groups.length);
      groups.push({ year, titles: [title] });
    }
  }

  return groups;
}

/**
 * Renders a lightweight loading shell while dynamic project params resolve inside Suspense.
 */
function ProjectDetailSkeleton() {
  return (
    <div className="mx-auto w-full max-w-[1800px] animate-pulse">
      <div className="aspect-[16/9] max-h-[82vh] w-full rounded-2xl bg-neutral-900" />
      <div className="mt-8 space-y-4 sm:mt-10">
        <div className="h-3 w-40 bg-neutral-800" />
        <div className="h-12 w-2/3 bg-neutral-800" />
      </div>
    </div>
  );
}

/**
 * Awaits the route slug inside a Suspense boundary and renders the project case-study body.
 */
async function ProjectDetailContent({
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
  const awardGroups = groupAwardsByYear(project.awards);

  return (
    <div className="mx-auto w-full max-w-[1800px]">
      {/* Near-full-width cross-fade gallery right below the navbar */}
      <ImageCarousel
        slides={project.gallery}
        ariaLabel={`${project.title} gallery`}
        sizes="(max-width: 1024px) 100vw, 96vw"
        className="aspect-[16/9] max-h-[82vh] w-full rounded-2xl bg-neutral-900"
      />

        {/* Title, location, and category block below the carousel */}
        <header className="mt-8 flex flex-col justify-between gap-4 sm:mt-10 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs tracking-[0.18em] text-red-400 uppercase">
              {project.location}
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-stone-50 sm:text-6xl lg:text-7xl">
              {project.title}
            </h1>
          </div>

          <span className="w-fit shrink-0 font-mono text-[11px] tracking-[0.16em] text-red-300 uppercase">
            {project.category}
          </span>
        </header>

        {/* Enlarged key architectural metrics strip with count-up */}
        <ProjectHighlights highlights={project.highlights} />

        {/* 12-column editorial dossier + narrative */}
        <section className="mt-14 grid grid-cols-1 gap-12 pt-8 lg:mt-20 lg:grid-cols-12 lg:gap-16 lg:pt-10">
          {/* Left sticky dossier */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-10">
              <h2 className="font-mono text-xs tracking-[0.18em] text-stone-400 uppercase">
                Project Dossier
              </h2>
              <dl className="mt-6 space-y-2">
                {dossierSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex flex-col gap-1 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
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

            <div className="mt-10 space-y-10 pt-6 sm:mt-12 sm:space-y-12 sm:pt-8">
              {project.narrative.map((section, index) => (
                <article
                  key={section.heading}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:gap-8"
                >
                  <div className="sm:col-span-4">
                    <span className="font-mono text-[11px] tracking-[0.16em] text-red-400 uppercase">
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

        {/* Awards & Recognition vertical timeline spine */}
        {awardGroups.length > 0 && (
          <section className="mt-16 grid grid-cols-1 gap-10 pt-8 lg:mt-20 lg:grid-cols-12 lg:gap-16 lg:pt-10">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-xs tracking-[0.18em] text-stone-400 uppercase">
                Awards &amp; Recognition
              </h2>
              <p className="mt-3 font-mono text-xs tracking-[0.16em] text-stone-500 tabular-nums uppercase">
                {project.awards.length} Honors
              </p>
            </div>

            <div className="lg:col-span-8">
              <ol className="relative space-y-10 border-l border-white/15 pl-7 sm:pl-10">
                {awardGroups.map((group) => (
                  <li key={group.year} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute top-2 -left-[33px] h-2.5 w-2.5 rounded-full bg-red-500 sm:-left-[45px]"
                    />
                    <span className="font-mono text-xs tracking-[0.2em] text-red-400 tabular-nums uppercase">
                      {group.year}
                    </span>
                    <ul className="mt-3 space-y-3">
                      {group.titles.map((title) => (
                        <li
                          key={title}
                          className="pb-1 text-lg leading-snug font-medium text-stone-100 sm:text-xl"
                        >
                          {title}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* Next project navigation footer */}
        <footer className="mt-16 pt-8 sm:mt-24 sm:pt-10">
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex flex-col justify-between gap-4 rounded-2xl bg-white/[0.03] p-7 transition-colors duration-300 hover:bg-red-500/[0.06] sm:flex-row sm:items-center sm:p-10"
          >
            <div>
              <span className="font-mono text-[11px] tracking-[0.18em] text-red-300/90 uppercase">
                Next Project &mdash; {nextProject.category}
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-stone-50 sm:text-4xl">
                {nextProject.title}
              </h3>
            </div>
            <span className="inline-flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-stone-200 uppercase transition-all duration-300 group-hover:translate-x-1 group-hover:text-red-400">
              <span>View Case Study</span>
              <span aria-hidden="true">&rarr;</span>
            </span>
          </Link>
        </footer>
    </div>
  );
}

/**
 * Renders the full architectural case-study detail page shell for a project, wrapping
 * param-dependent content in Suspense for instant App Shell navigation.
 */
export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main className="min-h-screen bg-neutral-950 px-3 pt-20 pb-12 text-stone-100 sm:px-5 sm:pt-24 sm:pb-16 lg:px-6">
      <ScrollToTopInstant />
      <Suspense fallback={<ProjectDetailSkeleton />}>
        <ProjectDetailContent params={params} />
      </Suspense>
    </main>
  );
}
