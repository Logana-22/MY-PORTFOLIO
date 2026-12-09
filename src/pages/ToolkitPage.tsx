import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Cpu,
  DoorOpen,
  Layers,
  Server,
  Terminal,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES, type RoutePath, type SkillCategory } from '../data/portfolioData';
import { LayeredCardStack } from '../components/LayeredCardStack';

interface ToolkitPageProps {
  onNavigate: (to: RoutePath) => void;
}

const CATEGORY_ICONS = {
  languages: Terminal,
  frontend: Layers,
  backend: Server,
  ai: Cpu,
  analytics: BarChart3,
  devtools: Wrench,
} as const;

const CATEGORY_SURFACE_TINTS: Record<string, string> = {
  languages: '#171C24',
  frontend: '#1B1924',
  backend: '#17201C',
  ai: '#201A19',
  analytics: '#1F1C17',
  devtools: '#171B22',
};

type StackableCategory = SkillCategory & { surfaceTint: string };

export function ToolkitPage({ onNavigate }: ToolkitPageProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const stackedCategories = useMemo<StackableCategory[]>(
    () =>
      SKILL_CATEGORIES.map((cat) => ({
        ...cat,
        surfaceTint: CATEGORY_SURFACE_TINTS[cat.id] ?? '#191C24',
      })),
    []
  );

  const renderCategoryCard = (category: StackableCategory, isActive: boolean) => {
    const Icon = CATEGORY_ICONS[category.id as keyof typeof CATEGORY_ICONS] ?? Terminal;

    return (
      <div className="flex h-full flex-col justify-between p-5 sm:p-8">
        <div>
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#F2EDE4]/10 pb-5">
            <div>
              <span
                className="font-mono text-xs uppercase tracking-[0.2em]"
                style={{ color: category.accent }}
              >
                Category {category.number} / 0{SKILL_CATEGORIES.length}
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#F2EDE4] sm:text-3xl">
                {category.title}
              </h2>
              <p className="mt-1 text-sm text-[#B7B0A4]">{category.subtitle}</p>
            </div>

            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#F2EDE4]/12 bg-[#121318]"
              style={{ color: category.accent }}
            >
              <Icon className="h-5 w-5" />
            </div>
          </div>

          {/* Verified Technologies Inside Foreground Category Card */}
          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {category.items.map((tool) => (
              <div
                key={tool.name}
                className="flex flex-col justify-between rounded-xl border border-[#F2EDE4]/10 bg-[#121318]/80 p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-medium text-[#F2EDE4] sm:text-lg">
                      {tool.name}
                    </h3>
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: category.accent }}
                    />
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#B7B0A4]">{tool.context}</p>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-[#F2EDE4]/8 pt-2.5">
                  {tool.appliedIn.map((ref) =>
                    ref.projectId ? (
                      <button
                        key={ref.label}
                        type="button"
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => onNavigate(`/projects/${ref.projectId}`)}
                        className="focus-ring inline-flex items-center gap-1 rounded-full border border-[#F2EDE4]/15 bg-[#191C24] px-2.5 py-1 font-mono text-[10px] text-[#F2EDE4] transition-colors hover:border-[#C2A675]/60"
                      >
                        <span>{ref.label}</span>
                        <ArrowUpRight className="h-3 w-3 text-[#C2A675]" />
                      </button>
                    ) : (
                      <span
                        key={ref.label}
                        className="rounded-full border border-[#F2EDE4]/10 bg-[#191C24]/70 px-2.5 py-1 font-mono text-[10px] text-[#9B958A]"
                      >
                        {ref.label}
                      </span>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[#F2EDE4]/10 pt-4 font-mono text-[11px] text-[#837E74]">
          <span>Verified skills applied across projects &amp; coursework</span>
          <span style={{ color: category.accent }}>
            {category.items.length} {category.items.length === 1 ? 'Technology' : 'Technologies'}
          </span>
        </div>
      </div>
    );
  };

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between py-8 sm:py-10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#966353]/14 to-transparent"
      />
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="mb-7 flex flex-col justify-between gap-4 border-b border-[#F2EDE4]/10 pb-5 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#B57F6E]">
              Door 04 • Muted Terracotta Corridor // My Toolkit
            </span>
            <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#F2EDE4] sm:text-4xl">
              My Toolkit
            </h1>
            <p className="mt-2 max-w-xl text-sm text-[#B7B0A4]">
              Select any layered category card behind to bring it forward and inspect my verified technologies.
            </p>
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
              onClick={() => onNavigate('/story')}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#B57F6E]/40 bg-[#966353]/20 px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#F2EDE4] transition-colors hover:bg-[#966353]/35"
            >
              My Story →
            </button>
          </div>
        </div>

        {/* Layered Overlapping Category Card Stack */}
        <LayeredCardStack
          items={stackedCategories}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
          ariaLabel="Layered stack of toolkit categories"
          desktopStepX={42}
          mobileStepY={40}
          minHeightClass="md:min-h-[530px]"
          renderCard={renderCategoryCard}
        />

        {/* Subtle Architectural Interaction Cue */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F2EDE4]/10 pt-4">
          <p className="font-mono text-[11px] tracking-wide text-[#837E74]">
            Click any layered category spine behind, drag sideways, or press arrow keys to bring it forward.
          </p>
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#B7B0A4]">
            Layer {stackedCategories[activeIndex].number} / 0{stackedCategories.length}
          </span>
        </div>
      </div>
    </section>
  );
}
