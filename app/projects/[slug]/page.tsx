import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "../../data/projects";

/**
 * Generates static route params for all known projects at build time.
 */
export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

/**
 * Renders a clean placeholder detail page for a project until full case-study content is added.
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

  return (
    <main className="min-h-screen bg-neutral-950 px-6 py-16 text-stone-100 sm:px-12 lg:px-16">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-stone-400 uppercase transition-colors hover:text-stone-100"
        >
          <span aria-hidden="true">&larr;</span>
          <span>Back to Home</span>
        </Link>

        <div className="mt-10">
          <p className="font-mono text-xs tracking-[0.18em] text-stone-400 uppercase">
            {project.location}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-[-0.03em] text-stone-50 sm:text-6xl">
            {project.title}
          </h1>
        </div>

        <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-neutral-900">
          <Image
            src={project.image}
            alt={`${project.title} in ${project.location}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>

        {project.awards.length > 0 && (
          <section className="mt-12 border-t border-white/10 pt-8">
            <h2 className="font-mono text-xs tracking-[0.18em] text-stone-400 uppercase">
              Awards &amp; Recognition
            </h2>
            <ul className="mt-4 space-y-2.5 text-base text-stone-200 sm:text-lg">
              {project.awards.map((award) => (
                <li key={award}>{award}</li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-12 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm text-stone-400">
          Project case study details coming next.
        </p>
      </div>
    </main>
  );
}
