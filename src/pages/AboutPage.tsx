import { motion } from 'framer-motion';
import { DoorOpen, Eye, FileDown, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE, type RoutePath } from '../data/portfolioData';
import type { LightboxPayload } from '../components/ImageLightbox';

interface AboutPageProps {
  onNavigate: (to: RoutePath) => void;
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export function AboutPage({ onNavigate, onOpenLightbox }: AboutPageProps) {
  return (
    <section className="relative min-h-[calc(100vh-4rem)] py-8 sm:py-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#566F82]/14 to-transparent"
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header Bar */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#F2EDE4]/10 pb-5">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#7A96AB]">
              Door 01 • Dusty Blue Corridor // About Me
            </span>
            <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#F2EDE4] sm:text-4xl">
              {PROFILE.name}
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
              onClick={() => onNavigate('/story')}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#7A96AB]/40 bg-[#566F82]/20 px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#F2EDE4] transition-colors hover:bg-[#566F82]/35"
            >
              My Story →
            </button>
          </div>
        </div>

        {/* Editorial Two-Column Layout */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Portrait & Facts */}
          <motion.aside
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-4"
          >
            <div className="overflow-hidden rounded-2xl border border-[#F2EDE4]/12 bg-[#191C24] p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#121318]">
                <img
                  src={PROFILE.portraitUrl}
                  alt={`${PROFILE.name} — ${PROFILE.identity}`}
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121318]/80 via-transparent to-transparent"
                />
                <div className="absolute inset-x-3 bottom-3 rounded-xl border border-[#F2EDE4]/15 bg-[#121318]/85 p-3 backdrop-blur-md">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C2A675]">
                    {PROFILE.identity}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#B7B0A4]">
                    <MapPin className="h-3.5 w-3.5 text-[#7A96AB]" />
                    SNS College of Engineering, Coimbatore
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <a
                  href={PROFILE.resumePdfUrl}
                  download="Logana_Latchmi_E_Resume.pdf"
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-[#566F82] px-3 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-[#F2EDE4] transition-colors hover:bg-[#647F94]"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  Resume PDF
                </a>
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      title: 'Logana Latchmi E — Resume',
                      subtitle: 'Verified Resume',
                      imageUrl: PROFILE.resumeImageUrl,
                      downloadName: 'Logana_Latchmi_E_Resume.png',
                    })
                  }
                  className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl border border-[#F2EDE4]/15 bg-[#121318] px-3 py-2.5 font-mono text-[11px] uppercase tracking-wider text-[#B7B0A4] transition-colors hover:border-[#C2A675]/60 hover:text-[#F2EDE4]"
                >
                  <Eye className="h-3.5 w-3.5 text-[#C2A675]" />
                  Preview
                </button>
              </div>

              <div className="mt-4 space-y-2 border-t border-[#F2EDE4]/10 pt-3 text-xs text-[#B7B0A4]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase text-[#837E74]">Degree</span>
                  <span>B.E. CSE (2024–2028)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase text-[#837E74]">CGPA</span>
                  <span className="font-mono text-[#F2EDE4]">8.4</span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <span className="font-mono text-[10px] uppercase text-[#837E74]">Languages</span>
                  <span className="text-right">{PROFILE.languages.join(' • ')}</span>
                </div>
              </div>
            </div>
          </motion.aside>

          {/* Editorial Bio, Approach & Academic Summary */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="space-y-6 lg:col-span-8"
          >
            <div className="rounded-2xl border border-[#F2EDE4]/10 bg-[#191C24]/90 p-6 sm:p-8">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C2A675]">
                Profile & Philosophy
              </span>
              <h2 className="mt-2 font-display text-2xl font-medium leading-snug text-[#F2EDE4] sm:text-3xl">
                {PROFILE.aboutLead}
              </h2>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#B7B0A4] sm:text-base">
                {PROFILE.aboutParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              {/* Approach Grid */}
              <div className="mt-7 grid grid-cols-1 gap-4 border-t border-[#F2EDE4]/10 pt-6 sm:grid-cols-3">
                {PROFILE.approachPrinciples.map((item) => (
                  <div
                    key={item.code}
                    className="rounded-xl border border-[#F2EDE4]/10 bg-[#121318]/75 p-4"
                  >
                    <span className="font-mono text-xs text-[#7A96AB]">{item.code}</span>
                    <h3 className="mt-1 font-display text-base font-medium text-[#F2EDE4]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#9B958A]">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Focus */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-[#F2EDE4]/10 bg-[#191C24]/90 p-6">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#7A96AB]">
                  <GraduationCap className="h-4 w-4" />
                  Current Education
                </div>
                <h3 className="mt-3 font-display text-lg font-medium text-[#F2EDE4]">
                  {PROFILE.education[0].degree}
                </h3>
                <p className="mt-1 font-mono text-xs text-[#C2A675]">
                  {PROFILE.education[0].institution}
                </p>
                <p className="mt-2 text-xs text-[#B7B0A4]">
                  {PROFILE.education[0].period} • {PROFILE.education[0].score}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-[#9B958A]">
                  {PROFILE.education[0].highlights}
                </p>
              </div>

              <div className="rounded-2xl border border-[#F2EDE4]/10 bg-[#191C24]/90 p-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C2A675]">
                  Areas of Focus
                </span>
                <div className="mt-4 flex flex-wrap gap-2">
                  {PROFILE.interests.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[#F2EDE4]/12 bg-[#121318] px-3.5 py-1.5 font-mono text-xs text-[#D7D0C4]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
