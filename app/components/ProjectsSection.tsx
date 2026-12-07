"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { FEATURED_PROJECTS, type Project } from "../data/projects";

/**
 * Renders a single Apple-style full-bleed project card that links to its detail route
 * and reveals award details on hover while keeping the resting state uncluttered.
 */
function ProjectCard({ project, index }: { project: Project; index: number }) {
  const hasAwards = project.awards.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: (index % 2) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group relative flex min-h-[540px] flex-col justify-between overflow-hidden border border-white/10 bg-neutral-900 transition-colors duration-300 hover:border-white/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-200 sm:min-h-[640px] lg:min-h-[740px]"
      >
      <Image
        src={project.image}
        alt={`${project.title} in ${project.location}`}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />

      {/* Top-down and stronger bottom-up linear gradient backdrops for text legibility */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-neutral-950/60 via-transparent to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-neutral-950/95 via-neutral-950/60 to-transparent transition-opacity duration-500 group-hover:from-neutral-950 group-hover:via-neutral-950/75"
        aria-hidden="true"
      />

      {/* Top metadata bar: location */}
      <div className="relative z-10 p-7 sm:p-10">
        <span className="font-mono text-[11px] tracking-[0.16em] text-red-300/90 uppercase">
          {project.location}
        </span>
      </div>

      {/* Bottom title + hover-revealed award details */}
      <div className="relative z-10 p-7 sm:p-10">
        <h3 className="font-display text-3xl leading-[1.06] font-semibold tracking-[-0.025em] text-stone-50 sm:text-4xl lg:text-[2.75rem]">
          {project.title}
        </h3>

        {hasAwards && (
          <ul className="mt-3 space-y-1.5 overflow-hidden text-xs leading-relaxed text-stone-300/90 transition-all duration-500 md:max-h-0 md:opacity-0 md:group-hover:max-h-40 md:group-hover:opacity-100 sm:text-sm">
            {project.awards.map((award) => (
              <li key={award} className="line-clamp-2">
                {award}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-4 inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-stone-200 uppercase transition-all duration-300 group-hover:translate-x-1 group-hover:text-red-400">
          <span>Explore Project</span>
          <span aria-hidden="true">&rarr;</span>
        </div>
      </div>
    </Link>
    </motion.div>
  );
}

/**
 * Renders the 2-column Apple-inspired Featured Projects grid (4 featured cards)
 * below the scroll sequence, with a link to the full categorized projects page.
 */
export default function ProjectsSection() {
  return (
    <div
      id="projects"
      role="region"
      aria-labelledby="selected-projects-heading"
      className="relative z-10 w-full scroll-mt-20 bg-neutral-950 px-3 pt-8 pb-24 sm:px-5 sm:pt-12 sm:pb-32 lg:px-6"
    >
      <div className="mx-auto max-w-[1680px]">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          className="mb-8 flex flex-col items-center px-3 text-center sm:mb-10 sm:px-4"
        >
          <h2
            id="selected-projects-heading"
            className="font-display text-4xl font-semibold tracking-[-0.03em] text-[#e11d38] sm:text-6xl lg:text-7xl"
          >
            Projects
          </h2>
        </motion.header>

        <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          className="mt-12 flex justify-center sm:mt-14"
        >
          <Link
            href="/projects"
            className="group inline-flex items-center gap-3 border border-red-500/35 bg-transparent px-8 py-4 font-mono text-xs tracking-[0.18em] text-stone-100 uppercase transition-colors duration-300 hover:border-red-500 hover:bg-red-500 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-stone-200"
          >
            <span>More Projects</span>
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
