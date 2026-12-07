import PreconstructionSection from "./components/PreconstructionSection";
import ProjectsSection from "./components/ProjectsSection";
import ScrollSequenceCanvas from "./components/ScrollSequenceCanvas";
import WhyMattSection from "./components/WhyMattSection";

/**
 * Renders the homepage with the scroll-scrubbing canvas, Projects, Why MATT, and Preconstruction.
 */
export default function Home() {
  return (
    <main className="w-full bg-neutral-950">
      <ScrollSequenceCanvas />
      <ProjectsSection />
      <WhyMattSection />
      <PreconstructionSection />
    </main>
  );
}
