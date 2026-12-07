import type { Metadata } from "next";
import Link from "next/link";
import ProjectsCatalog from "../components/ProjectsCatalog";
import { PROJECTS } from "../data/projects";

export const metadata: Metadata = {
  title: "Projects | MATT Construction",
  description:
    "Explore MATT Construction projects across cultural, hospitality, studio, education, adaptive reuse, and commercial sectors.",
};

/**
 * Renders the full categorized projects archive page at /projects.
 */
export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-neutral-950 px-3 pt-28 pb-24 text-stone-100 sm:px-5 sm:pt-32 sm:pb-32 lg:px-6">
      <div className="mx-auto w-full max-w-[1680px]">
        <header className="mb-10 flex flex-col justify-between gap-6 sm:mb-12 sm:flex-row sm:items-end">
          <div>
            <Link
              href="/#projects"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-stone-400 uppercase transition-colors hover:text-stone-100"
            >
              <span aria-hidden="true">&larr;</span>
              <span>Back to Home</span>
            </Link>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] text-stone-50 sm:text-6xl lg:text-7xl">
              All Projects
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-stone-400 sm:text-base">
              Curated portfolio across {PROJECTS.length} landmark California and
              regional builds, organized by market sector.
            </p>
          </div>
        </header>

        <ProjectsCatalog />
      </div>
    </main>
  );
}
