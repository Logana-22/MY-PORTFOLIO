import { useState } from 'react';
import { ArrowUpRight, DoorOpen } from 'lucide-react';
import { PROJECTS, type ProjectEntry, type RoutePath } from '../data/portfolioData';
import { ProjectVisual } from '../components/ProjectVisual';
import { LayeredCardStack } from '../components/LayeredCardStack';

interface ProjectsPageProps {
  onNavigate: (to: RoutePath) => void;
}

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const renderProjectCard = (project: ProjectEntry, isActive: boolean) => (
    <article className="grid h-full grid-cols-1 items-center gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:gap-8">
      {/* Project Visual / Mockup */}
      <button
        type="button"
        tabIndex={isActive ? 0 : -1}
        onClick={() => onNavigate(`/projects/${project.id}`)}
        aria-label={`Open ${project.title} case study`}
        className="focus-ring group relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#F2EDE4]/15 bg-[#121318] text-left lg:col-span-7"
      >
        <ProjectVisual project={project} />
        <div className="absolute bottom-3 left-3 rounded-full border border-[#F2EDE4]/15 bg-[#121318]/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D7D0C4] backdrop-blur-sm">
          {project.environmentTag}
        </div>
      </button>

      {/* Project Title, Summary, Contribution & Tech Labels */}
      <div className="flex h-full flex-col justify-between lg:col-span-5">
        <div>
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]">
            <span style={{ color: project.accent }}>
              Project {project.number} / 0{PROJECTS.length}
            </span>
            <span className="text-[#837E74]">•</span>
            <span className="text-[#B7B0A4]">{project.domain}</span>
          </div>

          <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F2EDE4] sm:text-3xl">
            {project.title}
          </h2>
          <p className="mt-1 font-mono text-xs text-[#C2A675]">{project.subtitle}</p>

          <p className="mt-3.5 text-sm leading-relaxed text-[#B7B0A4]">{project.summary}</p>

          <div className="mt-4 rounded-xl border border-[#F2EDE4]/10 bg-[#121318]/75 p-3.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#837E74]">
              My Verified Contribution
            </span>
            <p className="mt-1 text-xs leading-relaxed text-[#D7D0C4]">{project.contribution}</p>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[#F2EDE4]/12 bg-[#121318] px-2.5 py-1 font-mono text-[11px] text-[#D7D0C4]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-5 border-t border-[#F2EDE4]/10 pt-4">
          <button
            type="button"
            tabIndex={isActive ? 0 : -1}
            onClick={() => onNavigate(`/projects/${project.id}`)}
            className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#F2EDE4] px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-[#121318] transition-colors hover:bg-[#E2DACB]"
          >
            Open Detailed Case Study
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between py-8 sm:py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#776B86]/14 to-transparent"
      />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* Header Bar */}
        <div className="mb-7 flex flex-col justify-between gap-4 border-b border-[#F2EDE4]/10 pb-5 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#9A8DAA]">
              Door 02 • Soft Muted Lavender Corridor // App Development Stack
            </span>
            <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#F2EDE4] sm:text-4xl">
              My Projects
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('/doors')}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#F2EDE4]/15 bg-[#191C24] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#B7B0A4] transition-colors hover:border-[#C2A675]/60 hover:text-[#F2EDE4]"
            >
              <DoorOpen className="h-3.5 w-3.5 text-[#C2A675]" />
              Return to Four Doors
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/achievements')}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#9A8DAA]/40 bg-[#776B86]/20 px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#F2EDE4] transition-colors hover:bg-[#776B86]/35"
            >
              Achievements →
            </button>
          </div>
        </div>

        {/* Layered Overlapping Project Card Stack */}
        <LayeredCardStack
          items={PROJECTS}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
          ariaLabel="Layered stack of portfolio projects"
          desktopStepX={58}
          mobileStepY={44}
          minHeightClass="md:min-h-[505px]"
          renderCard={renderProjectCard}
        />

        {/* Subtle Architectural Interaction Cue */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F2EDE4]/10 pt-4">
          <p className="font-mono text-[11px] tracking-wide text-[#837E74]">
            Click any layered card edge behind, drag sideways, or press arrow keys to bring a project forward.
          </p>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B7B0A4]">
            Layer {PROJECTS[activeIndex].number} / 0{PROJECTS.length}
          </span>
        </div>
      </div>
    </section>
  );
}
