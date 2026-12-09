import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, DoorOpen, ExternalLink, Eye, Flame, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, type RoutePath } from '../data/portfolioData';
import type { LightboxPayload } from '../components/ImageLightbox';

interface AchievementsPageProps {
  onNavigate: (to: RoutePath) => void;
  onOpenLightbox: (payload: LightboxPayload) => void;
}

type AchievementFilter = 'all' | 'Hackathon' | 'Coding & Discipline';

export function AchievementsPage({ onNavigate, onOpenLightbox }: AchievementsPageProps) {
  const [filter, setFilter] = useState<AchievementFilter>('all');

  const items = useMemo(() => {
    if (filter === 'all') return ACHIEVEMENTS;
    return ACHIEVEMENTS.filter((a) => a.category === filter);
  }, [filter]);

  const highlightMetrics = [
    { label: 'SWAFINIX Global AI', value: 'Top 10 / 2,500+', sub: 'State 1st Rank', accent: '#C2A675' },
    { label: 'Pathway GenAI • IIT Madras', value: 'Top 30 / 2,200+', sub: 'National Recognition', accent: '#7A96AB' },
    { label: 'MAAYAI Gaming Hackathon', value: '4th Place', sub: 'Erode Sengunthar EC', accent: '#9A8DAA' },
    { label: 'Multipli • VIT Vellore', value: 'Top 10', sub: 'Funobotz Game', accent: '#849E8B' },
  ];

  return (
    <section className="relative min-h-[calc(100vh-4rem)] py-8 sm:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#637A69]/14 to-transparent"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#F2EDE4]/10 pb-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#849E8B]">
              Door 03 • Sage Green Corridor // Achievements
            </span>
            <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#F2EDE4] sm:text-4xl">
              My Achievements
            </h1>
            <p className="mt-2 max-w-xl text-sm text-[#B7B0A4]">
              Verified hackathon placements, team recognitions, and daily algorithmic problem-solving milestones.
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
              onClick={() => onNavigate('/skills')}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#849E8B]/40 bg-[#637A69]/20 px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#F2EDE4] transition-colors hover:bg-[#637A69]/35"
            >
              Toolkit →
            </button>
          </div>
        </div>

        {/* Highlight Numbers */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlightMetrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
              className="rounded-2xl border border-[#F2EDE4]/10 bg-[#191C24]/90 p-5"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#9B958A]">
                {metric.label}
              </span>
              <p
                className="mt-2 font-display text-2xl font-semibold tracking-tight"
                style={{ color: metric.accent }}
              >
                {metric.value}
              </p>
              <p className="mt-1 font-mono text-xs text-[#837E74]">{metric.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Filter */}
        <div className="mb-8 inline-flex flex-wrap gap-1.5 rounded-2xl border border-[#F2EDE4]/10 bg-[#191C24] p-1.5">
          {(
            [
              { id: 'all', label: `All Records (${ACHIEVEMENTS.length})` },
              { id: 'Hackathon', label: 'Hackathons' },
              { id: 'Coding & Discipline', label: 'Coding Discipline' },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`focus-ring rounded-xl px-4 py-2 font-mono text-xs uppercase tracking-wider transition-all ${
                  active
                    ? 'bg-[#637A69]/30 text-[#F2EDE4] ring-1 ring-[#849E8B]/50'
                    : 'text-[#9B958A] hover:text-[#F2EDE4]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Achievement Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: idx * 0.04 }}
              className="flex flex-col justify-between rounded-2xl border border-[#F2EDE4]/10 bg-[#191C24]/85 p-6 transition-colors hover:border-[#F2EDE4]/20"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider"
                    style={{
                      color: item.accent,
                      borderColor: `${item.accent}55`,
                      backgroundColor: `${item.accent}18`,
                    }}
                  >
                    {item.category === 'Coding & Discipline' ? (
                      <Flame className="h-3.5 w-3.5" />
                    ) : (
                      <Trophy className="h-3.5 w-3.5" />
                    )}
                    {item.metricBadge}
                  </span>

                  <span className="font-mono text-xs text-[#837E74]">{item.date}</span>
                </div>

                <h2 className="mt-4 font-display text-xl font-medium text-[#F2EDE4] sm:text-2xl">
                  {item.title}
                </h2>
                <p className="mt-1 font-mono text-xs text-[#B7B0A4]">
                  {item.event} • <span style={{ color: item.accent }}>{item.locationOrHost}</span>
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#B7B0A4]">{item.description}</p>

                {item.teamRole && (
                  <p className="mt-3 border-l-2 border-[#C2A675]/65 pl-3 font-mono text-xs text-[#D7D0C4]">
                    {item.teamRole}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F2EDE4]/10 pt-4">
                <div className="flex flex-wrap items-center gap-2">
                  {item.image && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenLightbox({
                          title: item.title,
                          subtitle: `${item.rank} • ${item.date}`,
                          imageUrl: item.image!,
                        })
                      }
                      className="focus-ring inline-flex items-center gap-2 rounded-xl border border-[#F2EDE4]/15 bg-[#121318] px-3.5 py-2 font-mono text-xs text-[#F2EDE4] transition-colors hover:border-[#C2A675]/60"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#C2A675]" />
                      View Proof / Certificate
                    </button>
                  )}

                  {item.secondaryImage && (
                    <button
                      type="button"
                      onClick={() =>
                        onOpenLightbox({
                          title: `${item.title} — 200-Day Streak`,
                          subtitle: 'LeetCode Daily Challenge',
                          imageUrl: item.secondaryImage!,
                        })
                      }
                      className="focus-ring inline-flex items-center gap-2 rounded-xl border border-[#F2EDE4]/15 bg-[#121318] px-3.5 py-2 font-mono text-xs text-[#D7D0C4] transition-colors hover:border-[#C2A675]/60"
                    >
                      <Award className="h-3.5 w-3.5 text-[#849E8B]" />
                      200-Day Proof
                    </button>
                  )}

                  {!item.image && !item.link && (
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#837E74]">
                      Verified Milestone Record
                    </span>
                  )}
                </div>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="focus-ring inline-flex items-center gap-1.5 font-mono text-xs text-[#C2A675] hover:text-[#F2EDE4]"
                  >
                    LeetCode Profile
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
