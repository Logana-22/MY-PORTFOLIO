import { motion } from 'framer-motion';
import { ArrowRight, DoorOpen, FileText, Linkedin, Mail } from 'lucide-react';
import { HeroChainReveal } from '../components/HeroChainReveal';
import { PROFILE, type RoutePath } from '../data/portfolioData';

interface HomePageProps {
  onNavigate: (to: RoutePath) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center py-8 lg:py-4">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        {/* Left: Calm Editorial Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#F2EDE4]/15 bg-[#191C24] px-4 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C2A675]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#B7B0A4]">
              SNSCE • B.E. CSE • {PROFILE.location}
            </span>
          </div>

          <h1 className="mt-7 font-display text-4xl font-semibold leading-[1.08] tracking-[-0.025em] text-[#F2EDE4] sm:text-6xl">
            Hi, I&apos;m Logana.
          </h1>

          <p className="mt-3 font-display text-xl font-normal tracking-tight text-[#7A96AB] sm:text-2xl">
            {PROFILE.identity}
          </p>

          <p className="mt-6 border-l-2 border-[#C2A675]/70 pl-4 font-mono text-xs uppercase tracking-[0.22em] text-[#D7D0C4] sm:text-sm">
            {PROFILE.tagline}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B7B0A4] sm:text-lg">
            {PROFILE.heroIntro}
          </p>

          {/* Primary Actions */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/doors')}
              className="focus-ring group inline-flex items-center gap-3 rounded-full bg-[#F2EDE4] px-7 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#121318] transition-all duration-300 hover:bg-[#E2DACB]"
            >
              <DoorOpen className="h-4 w-4 text-[#121318]" />
              <span>Explore Behind the Doors</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('/projects')}
              className="focus-ring inline-flex items-center gap-2.5 rounded-full border border-[#F2EDE4]/20 bg-[#191C24] px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#F2EDE4] transition-colors hover:border-[#C2A675]/70"
            >
              <span>View Projects</span>
            </button>
          </div>

          {/* Restrained Metadata Footer */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#F2EDE4]/10 pt-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#837E74]">
              Direct Channels
            </span>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="focus-ring inline-flex items-center gap-1.5 font-mono text-xs text-[#B7B0A4] transition-colors hover:text-[#F2EDE4]"
              >
                <Linkedin className="h-3.5 w-3.5 text-[#7A96AB]" />
                LinkedIn
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="focus-ring inline-flex items-center gap-1.5 font-mono text-xs text-[#B7B0A4] transition-colors hover:text-[#F2EDE4]"
              >
                <Mail className="h-3.5 w-3.5 text-[#C2A675]" />
                Email
              </a>
              <a
                href={PROFILE.resumePdfUrl}
                download="Logana_Latchmi_E_Resume.pdf"
                className="focus-ring inline-flex items-center gap-1.5 font-mono text-xs text-[#B7B0A4] transition-colors hover:text-[#F2EDE4]"
              >
                <FileText className="h-3.5 w-3.5 text-[#849E8B]" />
                Resume PDF
              </a>
            </div>
          </div>
        </motion.div>

        {/* Right: Isolated Silhouette & Metallic Chain Code Reveal (Zero Image Box) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <HeroChainReveal />
        </motion.div>
      </div>
    </section>
  );
}
