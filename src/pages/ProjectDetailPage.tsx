import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, DoorOpen, Info } from 'lucide-react';
import { PROJECTS, type RoutePath } from '../data/portfolioData';
import { ProjectVisual } from '../components/ProjectVisual';

interface ProjectDetailPageProps {
  projectId: string;
  onNavigate: (to: RoutePath) => void;
}

export function ProjectDetailPage({ projectId, onNavigate }: ProjectDetailPageProps) {
  const index = PROJECTS.findIndex((p) => p.id === projectId);
  const safeIdx = index >= 0 ? index : 0;
  const project = PROJECTS[safeIdx];
  const prevProject = PROJECTS[(safeIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(safeIdx + 1) % PROJECTS.length];

  return (
    <section className="relative min-h-[calc(100vh-4rem)] py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-[#F2EDE4]/10 pb-5">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#F2EDE4]/15 bg-[#191C24] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#F2EDE4] transition-colors hover:border-[#C2A675]/60"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#C2A675]" />
              All Projects
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/doors')}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#F2EDE4]/10 bg-[#191C24]/70 px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#B7B0A4] transition-colors hover:text-[#F2EDE4]"
            >
              <DoorOpen className="h-3.5 w-3.5" />
              Doors
            </button>
          </div>

          <span
            className="font-mono text-xs uppercase tracking-[0.2em]"
            style={{ color: project.accent }}
          >
            Project {project.number} // {project.domain}
          </span>
        </div>

        {/* Hero Visual & Summary */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12"
        >
          <div className="overflow-hidden rounded-2xl border border-[#F2EDE4]/15 bg-[#191C24] lg:col-span-7">
            <div className="aspect-[16/10] w-full">
              <ProjectVisual project={project} expanded />
            </div>
          </div>

          <div className="lg:col-span-5">
            <span className="inline-block rounded-full border border-[#F2EDE4]/15 bg-[#191C24] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#C2A675]">
              {project.environmentTag}
            </span>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#F2EDE4] sm:text-4xl">
              {project.title}
            </h1>
            <p className="mt-1.5 font-mono text-sm" style={{ color: project.accent }}>
              {project.subtitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#B7B0A4] sm:text-base">
              {project.summary}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#F2EDE4]/15 bg-[#191C24] px-3 py-1 font-mono text-xs text-[#F2EDE4]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Problem & Solution */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#F2EDE4]/10 bg-[#191C24]/90 p-6">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C2A675]">
              Problem Statement
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[#D7D0C4] sm:text-base">
              {project.problemStatement}
            </p>
          </div>

          <div className="rounded-2xl border border-[#F2EDE4]/10 bg-[#191C24]/90 p-6">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#7A96AB]">
              Proposed Solution
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[#D7D0C4] sm:text-base">
              {project.proposedSolution}
            </p>
          </div>
        </div>

        {/* Verified Contribution & Architecture */}
        <div className="mt-6 rounded-2xl border border-[#F2EDE4]/10 bg-[#191C24]/90 p-6">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#9A8DAA]">
            My Contribution
          </span>
          <p className="mt-2.5 text-sm leading-relaxed text-[#F2EDE4] sm:text-base">
            {project.contribution}
          </p>

          <ul className="mt-5 space-y-2.5 border-t border-[#F2EDE4]/10 pt-5">
            {project.implementationDetails.map((detail) => (
              <li key={detail} className="flex items-start gap-2.5 text-sm text-[#B7B0A4]">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: project.accent }}
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>

          {project.note && (
            <div className="mt-5 flex items-start gap-2 rounded-xl border border-[#F2EDE4]/10 bg-[#121318] px-4 py-3 font-mono text-xs text-[#9B958A]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C2A675]" />
              <span>{project.note}</span>
            </div>
          )}
        </div>

        {/* Previous / Next Case Study */}
        <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#F2EDE4]/10 pt-6 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onNavigate(`/projects/${prevProject.id}`)}
            className="focus-ring flex items-center justify-between rounded-2xl border border-[#F2EDE4]/10 bg-[#191C24]/80 p-4 text-left transition-colors hover:border-[#C2A675]/50"
          >
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#837E74]">
                ← Previous Case Study
              </span>
              <p className="mt-0.5 font-display text-base font-medium text-[#F2EDE4]">
                {prevProject.title}
              </p>
            </div>
            <ArrowLeft className="h-4 w-4 text-[#B7B0A4]" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate(`/projects/${nextProject.id}`)}
            className="focus-ring flex items-center justify-between rounded-2xl border border-[#F2EDE4]/10 bg-[#191C24]/80 p-4 text-right transition-colors hover:border-[#C2A675]/50"
          >
            <ArrowRight className="h-4 w-4 text-[#B7B0A4]" />
            <div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#837E74]">
                Next Case Study →
              </span>
              <p className="mt-0.5 font-display text-base font-medium text-[#F2EDE4]">
                {nextProject.title}
              </p>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
