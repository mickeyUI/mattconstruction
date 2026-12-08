"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PROJECT_CATEGORIES, PROJECTS, type Project } from "../data/projects";

/**
 * Converts a category display name into a stable DOM-safe anchor ID.
 */
function toCategoryId(category: string): string {
  return `category-${category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;
}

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
        decoding="async"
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
        <span className="rounded-full border border-white/15 bg-neutral-950/90 px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-stone-300 uppercase">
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
 * Lazily mounts a category section's project cards once it approaches the viewport
 * (or when explicitly forced via navigation), keeping initial DOM and image work light.
 */
function LazyCategorySection({
  category,
  projects,
  forceMounted,
  initiallyMounted,
  onInView,
}: {
  category: string;
  projects: Project[];
  forceMounted: boolean;
  initiallyMounted: boolean;
  onInView: (category: string) => void;
}) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isMounted, setIsMounted] = useState(initiallyMounted || forceMounted);
  const id = toCategoryId(category);

  useEffect(() => {
    if (forceMounted && !isMounted) {
      setIsMounted(true);
    }
  }, [forceMounted, isMounted]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    // Observer 1: lazy-mount cards 600px before entering the viewport
    const mountObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsMounted(true);
          mountObserver.disconnect();
        }
      },
      { rootMargin: "600px 0px" }
    );

    if (!isMounted) {
      mountObserver.observe(el);
    }

    // Observer 2: track active section for the right-side category rail
    const activeObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            onInView(category);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    activeObserver.observe(el);

    return () => {
      mountObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [category, isMounted, onInView]);

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={`${id}-heading`}
      style={{ contentVisibility: "auto", containIntrinsicSize: "auto 500px" }}
      className="scroll-mt-28"
    >
      <div className="mb-6 flex items-baseline justify-between border-b border-white/10 pb-4">
        <h2
          id={`${id}-heading`}
          className="font-display text-2xl font-semibold tracking-[-0.02em] text-stone-50 sm:text-3xl lg:text-4xl"
        >
          {category}
        </h2>
        <span className="font-mono text-[11px] tracking-[0.16em] text-stone-400 uppercase">
          {projects.length} {projects.length === 1 ? "Project" : "Projects"}
        </span>
      </div>

      {isMounted ? (
        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ArchiveProjectCard
              key={`${category}-${project.slug}`}
              project={project}
            />
          ))}
        </div>
      ) : (
        <div
          className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3"
          aria-hidden="true"
        >
          {projects.map((project) => (
            <div
              key={`${category}-placeholder-${project.slug}`}
              className="min-h-[380px] border border-white/5 bg-neutral-900/40 sm:min-h-[420px]"
            />
          ))}
        </div>
      )}
    </section>
  );
}

/**
 * Renders the full categorized projects archive with lazy-mounted sector sections
 * and a sticky, hover-to-expand vertical category navigator on the right edge.
 */
export default function ProjectsCatalog() {
  const categoryGroups = useMemo(
    () =>
      PROJECT_CATEGORIES.map((category) => ({
        category,
        projects: PROJECTS.filter((project) =>
          matchesCategory(project, category)
        ),
      })).filter((group) => group.projects.length > 0),
    []
  );

  const [activeCategory, setActiveCategory] = useState<string>(
    categoryGroups[0]?.category ?? ""
  );
  const [forcedCategories, setForcedCategories] = useState<Set<string>>(
    () => new Set()
  );
  const [isRailHovered, setIsRailHovered] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  /**
   * Forces the target category section to mount and smoothly scrolls to it.
   */
  const scrollToCategory = (category: string) => {
    setForcedCategories((prev) => {
      if (prev.has(category)) return prev;
      const next = new Set(prev);
      next.add(category);
      return next;
    });
    setActiveCategory(category);
    setIsMobileMenuOpen(false);

    // Wait one animation frame so forced mount renders before scrolling
    requestAnimationFrame(() => {
      const target = document.getElementById(toCategoryId(category));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  };

  return (
    <div className="relative">
      {/* Sequential category sections */}
      <div className="space-y-20 sm:space-y-28 lg:pr-12">
        {categoryGroups.map((group, index) => (
          <LazyCategorySection
            key={group.category}
            category={group.category}
            projects={group.projects}
            initiallyMounted={index < 2}
            forceMounted={forcedCategories.has(group.category)}
            onInView={setActiveCategory}
          />
        ))}
      </div>

      {/* Desktop sticky right-side hover-to-expand category rail */}
      <aside
        aria-label="Category quick navigation"
        onMouseEnter={() => setIsRailHovered(true)}
        onMouseLeave={() => setIsRailHovered(false)}
        className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 lg:block"
      >
        <div
          className={`flex flex-col items-end transition-all duration-300 ${
            isRailHovered
              ? "rounded-xl border border-white/15 bg-neutral-950/90 p-3 shadow-2xl backdrop-blur-md"
              : "p-1"
          }`}
        >
          {categoryGroups.map((group) => {
            const isActive = activeCategory === group.category;

            return (
              <button
                key={group.category}
                type="button"
                onClick={() => scrollToCategory(group.category)}
                onFocus={() => setIsRailHovered(true)}
                aria-label={`Jump to ${group.category}`}
                className={`group/item flex w-full cursor-pointer items-center justify-end gap-3 rounded-md py-1.5 transition-colors ${
                  isRailHovered ? "px-2.5 hover:bg-white/[0.06]" : "px-1"
                }`}
              >
                {isRailHovered && (
                  <span
                    className={`whitespace-nowrap font-mono text-[11px] tracking-[0.12em] uppercase transition-colors ${
                      isActive
                        ? "font-semibold text-red-500"
                        : "text-stone-400 group-hover/item:text-stone-100"
                    }`}
                  >
                    {group.category}
                  </span>
                )}

                <span
                  aria-hidden="true"
                  className={`block h-[2px] shrink-0 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-6 bg-red-500"
                      : "w-3 bg-white/30 group-hover/item:w-5 group-hover/item:bg-stone-300"
                  }`}
                />
              </button>
            );
          })}
        </div>
      </aside>

      {/* Mobile/tablet tap-to-open category index button & popover */}
      <div className="fixed right-4 bottom-5 z-40 lg:hidden">
        {isMobileMenuOpen && (
          <nav
            aria-label="Mobile category quick navigation"
            className="mb-3 max-h-[60vh] w-64 overflow-y-auto rounded-xl border border-white/15 bg-neutral-950/95 p-2 shadow-2xl backdrop-blur-md"
          >
            {categoryGroups.map((group) => {
              const isActive = activeCategory === group.category;
              return (
                <button
                  key={group.category}
                  type="button"
                  onClick={() => scrollToCategory(group.category)}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left font-mono text-[11px] tracking-[0.12em] uppercase transition-colors ${
                    isActive
                      ? "bg-red-500/15 text-red-400"
                      : "text-stone-300 hover:bg-white/[0.06] hover:text-stone-50"
                  }`}
                >
                  <span className="truncate">{group.category}</span>
                  <span className="ml-2 opacity-60">{group.projects.length}</span>
                </button>
              );
            })}
          </nav>
        )}

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-expanded={isMobileMenuOpen}
          className="ml-auto flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-neutral-950/90 px-4 py-2.5 font-mono text-[11px] tracking-[0.16em] text-stone-100 uppercase shadow-xl backdrop-blur-md transition-colors hover:border-white/40"
        >
          <span>{isMobileMenuOpen ? "Close" : "Categories"}</span>
        </button>
      </div>
    </div>
  );
}
