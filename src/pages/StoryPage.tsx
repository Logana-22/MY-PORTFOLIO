import { motion } from 'framer-motion';
import { Award, Briefcase, DoorOpen, Eye, GraduationCap } from 'lucide-react';
import { CERTIFICATES, INTERNSHIPS, PROFILE, type RoutePath } from '../data/portfolioData';
import type { LightboxPayload } from '../components/ImageLightbox';

interface StoryPageProps {
  onNavigate: (to: RoutePath) => void;
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export function StoryPage({ onNavigate, onOpenLightbox }: StoryPageProps) {
  const featuredCert = CERTIFICATES.find((c) => c.featured);

  return (
    <section className="relative min-h-[calc(100vh-4rem)] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#F2EDE4]/10 pb-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C2A675]">
              Journey, Internships &amp; Credentials // My Story
            </span>
            <h1 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#F2EDE4] sm:text-4xl">
              My Story
            </h1>
            <p className="mt-2 max-w-xl text-sm text-[#B7B0A4]">
              Education, verified internship experiences, and technical certifications shaping my growth as a Web &amp; AI Developer.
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
              onClick={() => onNavigate('/contact')}
              className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#C2A675]/40 bg-[#C2A675]/15 px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#F2EDE4] transition-colors hover:bg-[#C2A675]/25"
            >
              Contact →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: EXPERIENCE & INTERNSHIPS + Education */}
          <div className="space-y-10 lg:col-span-7">
            {/* Dedicated EXPERIENCE & INTERNSHIPS Section */}
            <div>
              <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#C2A675]">
                <Briefcase className="h-4 w-4" />
                EXPERIENCE &amp; INTERNSHIPS
              </div>

              <div className="space-y-4">
                {INTERNSHIPS.map((intern, idx) => (
                  <motion.div
                    key={intern.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.32, delay: idx * 0.05 }}
                    className="flex flex-col justify-between gap-4 rounded-2xl border border-[#F2EDE4]/10 bg-[#191C24]/90 p-5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7A96AB]">
                        {intern.organization}
                      </span>
                      <h2 className="mt-1 font-display text-lg font-medium text-[#F2EDE4] sm:text-xl">
                        {intern.organization.split(',')[0]} — {intern.role}
                      </h2>
                      {intern.period && (
                        <p className="mt-1 font-mono text-xs text-[#9B958A]">{intern.period}</p>
                      )}
                      {intern.detail && (
                        <p className="mt-2 text-sm leading-relaxed text-[#B7B0A4]">{intern.detail}</p>
                      )}
                    </div>

                    {intern.certificateImage && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenLightbox({
                            title: `${intern.organization} — ${intern.role}`,
                            subtitle: 'Verified Internship Certificate',
                            imageUrl: intern.certificateImage!,
                          })
                        }
                        className="focus-ring inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#F2EDE4]/15 bg-[#121318] px-3.5 py-2 font-mono text-xs text-[#F2EDE4] transition-colors hover:border-[#C2A675]/60"
                      >
                        <Eye className="h-3.5 w-3.5 text-[#C2A675]" />
                        View Certificate
                      </button>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education Section */}
            <div>
              <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#7A96AB]">
                <GraduationCap className="h-4 w-4" />
                Education
              </div>

              <div className="space-y-4 border-l border-[#F2EDE4]/15 pl-6">
                {PROFILE.education.map((edu) => (
                  <div
                    key={edu.degree}
                    className="relative rounded-2xl border border-[#F2EDE4]/10 bg-[#191C24]/85 p-5"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[30px] top-6 h-3 w-3 rounded-full border border-[#7A96AB] bg-[#121318]"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[#9B958A]">{edu.period}</span>
                      <span className="font-mono text-xs text-[#849E8B]">{edu.score}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-medium text-[#F2EDE4]">
                      {edu.degree}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-[#7A96AB]">
                      {edu.institution} • {edu.location}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#B7B0A4]">{edu.highlights}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Verified Certifications */}
          <div className="lg:col-span-5">
            <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#C2A675]">
              <Award className="h-4 w-4" />
              Verified Certifications
            </div>

            {featuredCert && (
              <div className="mb-5 overflow-hidden rounded-2xl border border-[#F2EDE4]/15 bg-[#191C24]/90 p-5">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      title: `${featuredCert.issuer} — ${featuredCert.title}`,
                      subtitle: `Certification ID: ${featuredCert.certificationId}`,
                      imageUrl: featuredCert.image,
                    })
                  }
                  className="focus-ring group w-full overflow-hidden rounded-xl border border-[#F2EDE4]/12 bg-[#121318]"
                >
                  <img
                    src={featuredCert.image}
                    alt={featuredCert.title}
                    className="w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
                <div className="mt-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C2A675]">
                    Featured Credential • {featuredCert.issuer}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-medium text-[#F2EDE4]">
                    {featuredCert.title}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] text-[#9B958A]">
                    Date: {featuredCert.date} • ID: {featuredCert.certificationId}
                  </p>
                </div>
              </div>
            )}

            <div className="space-y-2.5">
              {CERTIFICATES.map((cert) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() =>
                    onOpenLightbox({
                      title: `${cert.issuer} — ${cert.title}`,
                      subtitle: 'Verified Certificate',
                      imageUrl: cert.image,
                    })
                  }
                  className="focus-ring group flex w-full items-center justify-between gap-3 rounded-xl border border-[#F2EDE4]/10 bg-[#191C24]/80 p-4 text-left transition-colors hover:border-[#C2A675]/50"
                >
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#7A96AB]">
                      {cert.issuer}
                    </span>
                    <p className="mt-0.5 font-display text-sm font-medium text-[#F2EDE4]">
                      {cert.title}
                    </p>
                  </div>
                  <Eye className="h-4 w-4 shrink-0 text-[#837E74] transition-colors group-hover:text-[#C2A675]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
