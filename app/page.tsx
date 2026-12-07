import PreconstructionSection from "./components/PreconstructionSection";
import ProjectsSection from "./components/ProjectsSection";
import ScrollSequenceCanvas from "./components/ScrollSequenceCanvas";
import WhyMattSection from "./components/WhyMattSection";
import { HERO_SEQUENCE_BEATS, VDC_SEQUENCE_BEATS } from "./data/sequences";

/**
 * Renders the homepage with the hero scroll sequence, Projects, Why MATT, Preconstruction,
 * and the Virtual Design & Construction (VDC) 3D modeling scroll sequence.
 */
export default function Home() {
  return (
    <main className="w-full bg-neutral-950">
      <ScrollSequenceCanvas
        framesDir="/frames"
        totalFrames={207}
        ariaLabel="Construction sequence showcase"
        beats={HERO_SEQUENCE_BEATS}
        heightClass="h-[450vh]"
        showFilmFilter
        showScrollHint
      />
      <ProjectsSection />
      <WhyMattSection />
      <PreconstructionSection />
      <ScrollSequenceCanvas
        framesDir="/designframes"
        totalFrames={305}
        ariaLabel="Virtual Design and Construction 3D modeling sequence"
        beats={VDC_SEQUENCE_BEATS}
        heightClass="h-[580vh]"
        showFilmFilter
        lazyLoad
      />
    </main>
  );
}
