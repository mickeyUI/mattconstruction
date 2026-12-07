"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PROJECT_CATEGORIES, PROJECTS, type Project } from "../data/projects";

/**
 * Checks whether a project belongs to the given category name.
 */
function matchesCategory(project: Project, category: string): boolean {
  return (
    project.category === category ||
    (project.categories ? project.categories.includes(category) : false)
  );
}

/**
 * Renders a single project card for the categorized projects archive grid,
 * displaying location, category, title, and a link to its detail route.
 */
function ArchiveProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden border border-white/10 bg-neutral-900 transition-colors duration-300 hover:border-white/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-200 sm:min-h-[420px]"
    >
      <Image
        src={project.image}
        alt={`${project.title} in ${project.location}`}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-neutral-950/65 via-transparent to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-neutral-950/95 via-neutral-950/65 to-transparent transition-opacity duration-500 group-hover:from-neutral-950 group-hover:via-neutral-950/80"
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between gap-3 p-6">
        <span className="font-mono text-[11px] tracking-[0.16em] text-stone-200/90 uppercase">
          {project.location}
        </span>
        <span className="rounded-full border border-white/15 bg-neutral-950/70 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-stone-300 uppercase backdrop-blur-xs">
          {project.category}
        </span>
      </div>

      <div className="relative z-10 p-6">
        <h3 className="font-display text-2xl leading-[1.1] font-semibold tracking-[-0.02em] text-stone-50 sm:text-[1.65rem]">
          {project.title}
        </h3>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] tracking-[0.12em] text-stone-300/80 uppercase">
          {project.size && <span>{project.size}</span>}
          {project.architect && <span>{project.architect}</span>}
        </div>

        <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-stone-200 uppercase transition-transform duration-300 group-hover:translate-x-1">
          <span>Explore Project</span>
          <span aria-hidden="true">&rarr;</span>
        </div>
      </div>
    </Link>
  );
}

/**
 * Renders the interactive categorized projects catalog with category filter pills
 * and grouped sector sections when viewing all categories.
 */
export default function ProjectsCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const activeCategories = useMemo(
    () =>
      PROJECT_CATEGORIES.filter((cat) =>
        PROJECTS.some((project) => matchesCategory(project, cat))
      ),
    []
  );

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") {
      return PROJECTS;
    }
    return PROJECTS.filter((project) => matchesCategory(project, selectedCategory));
  }, [selectedCategory]);

  return (
    <div>
      {/* Category filter bar */}
      <nav
        aria-label="Project categories"
        className="mb-12 flex flex-wrap items-center gap-2 border-y border-white/10 py-5"
      >
        <button
          type="button"
          onClick={() => setSelectedCategory("All")}
          className={`cursor-pointer rounded-full border px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${
            selectedCategory === "All"
              ? "border-stone-100 bg-stone-100 text-neutral-950"
              : "border-white/15 bg-white/[0.02] text-stone-300 hover:border-white/35 hover:text-stone-100"
          }`}
        >
          All ({PROJECTS.length})
        </button>

        {activeCategories.map((category) => {
          const count = PROJECTS.filter((p) => matchesCategory(p, category)).length;
          const isActive = selectedCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`cursor-pointer rounded-full border px-4 py-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors ${
                isActive
                  ? "border-stone-100 bg-stone-100 text-neutral-950"
                  : "border-white/15 bg-white/[0.02] text-stone-300 hover:border-white/35 hover:text-stone-100"
              }`}
            >
              {category} ({count})
            </button>
          );
        })}
      </nav>

      {/* Grouped by category when "All" is selected, or flat grid for a single category */}
      {selectedCategory === "All" ? (
        <div className="space-y-16 sm:space-y-24">
          {activeCategories.map((category) => {
            const categoryProjects = PROJECTS.filter((p) =>
              matchesCategory(p, category)
            );
            return (
              <section key={category} aria-labelledby={`cat-${category}`}>
                <div className="mb-6 flex items-baseline justify-between border-b border-white/10 pb-4">
                  <h2
                    id={`cat-${category}`}
                    className="font-display text-2xl font-semibold tracking-[-0.02em] text-stone-50 sm:text-3xl"
                  >
                    {category}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className="cursor-pointer font-mono text-[11px] tracking-[0.16em] text-stone-400 uppercase transition-colors hover:text-stone-100"
                  >
                    {categoryProjects.length} Projects &rarr;
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {categoryProjects.map((project) => (
                    <ArchiveProjectCard
                      key={`${category}-${project.slug}`}
                      project={project}
                    />
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <section aria-label={selectedCategory}>
          <div className="mb-6 flex items-baseline justify-between border-b border-white/10 pb-4">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-stone-50 sm:text-3xl">
              {selectedCategory}
            </h2>
            <span className="font-mono text-[11px] tracking-[0.16em] text-stone-400 uppercase">
              {filteredProjects.length} Projects
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
            {filteredProjects.map((project) => (
              <ArchiveProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
