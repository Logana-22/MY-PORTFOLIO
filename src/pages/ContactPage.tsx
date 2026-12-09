import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Code2,
  Copy,
  DoorOpen,
  FileDown,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE, type RoutePath } from '../data/portfolioData';

interface ContactPageProps {
  onNavigate: (to: RoutePath) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [messageText, setMessageText] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] Message from ${senderName.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(messageText.trim() || 'Hello Logana,');
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center py-10 sm:py-14">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#F2EDE4]/10 pb-6">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C2A675]">
              Contact // Connect
            </span>
            <h1 className="mt-2 max-w-2xl font-display text-3xl font-semibold leading-tight tracking-tight text-[#F2EDE4] sm:text-5xl">
              Every great system begins with a curious question.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#B7B0A4] sm:text-base">
              Available for software engineering internships, AI and web development collaborations, and thoughtful engineering conversations.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/doors')}
            className="focus-ring inline-flex items-center gap-2 rounded-full border border-[#F2EDE4]/15 bg-[#191C24] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#B7B0A4] transition-colors hover:border-[#C2A675]/60 hover:text-[#F2EDE4]"
          >
            <DoorOpen className="h-3.5 w-3.5 text-[#C2A675]" />
            Back to Doors
          </button>
        </div>

        {/* Contact Grid */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 gap-8 lg:grid-cols-12"
        >
          <div className="space-y-4 lg:col-span-6">
            <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#F2EDE4]/10 bg-[#191C24]/90 p-5">
              <div className="min-w-0">
                <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C2A675]">
                  <Mail className="h-3.5 w-3.5" />
                  Email
                </span>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="focus-ring mt-1 block truncate font-display text-lg font-medium text-[#F2EDE4] hover:text-[#C2A675]"
                >
                  {PROFILE.email}
                </a>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="focus-ring flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#F2EDE4]/15 bg-[#121318] text-[#B7B0A4] transition-colors hover:border-[#C2A675] hover:text-[#F2EDE4]"
              >
                {copied ? <Check className="h-4 w-4 text-[#849E8B]" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>

            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
              className="focus-ring block rounded-2xl border border-[#F2EDE4]/10 bg-[#191C24]/90 p-5 transition-colors hover:border-[#7A96AB]/50"
            >
              <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#7A96AB]">
                <Phone className="h-3.5 w-3.5" />
                Phone
              </span>
              <span className="mt-1 block font-display text-lg font-medium text-[#F2EDE4]">
                {PROFILE.phone}
              </span>
            </a>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="focus-ring flex items-center gap-3 rounded-xl border border-[#F2EDE4]/10 bg-[#191C24]/85 p-4 font-mono text-xs uppercase tracking-wider text-[#D7D0C4] transition-colors hover:border-[#7A96AB] hover:text-[#F2EDE4]"
              >
                <Linkedin className="h-4 w-4 text-[#7A96AB]" />
                LinkedIn
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="focus-ring flex items-center gap-3 rounded-xl border border-[#F2EDE4]/10 bg-[#191C24]/85 p-4 font-mono text-xs uppercase tracking-wider text-[#D7D0C4] transition-colors hover:border-[#9A8DAA] hover:text-[#F2EDE4]"
              >
                <Github className="h-4 w-4 text-[#9A8DAA]" />
                GitHub
              </a>
              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noreferrer"
                className="focus-ring flex items-center gap-3 rounded-xl border border-[#F2EDE4]/10 bg-[#191C24]/85 p-4 font-mono text-xs uppercase tracking-wider text-[#D7D0C4] transition-colors hover:border-[#C2A675] hover:text-[#F2EDE4]"
              >
                <Code2 className="h-4 w-4 text-[#C2A675]" />
                LeetCode
              </a>
              <a
                href={PROFILE.resumePdfUrl}
                download="Logana_Latchmi_E_Resume.pdf"
                className="focus-ring flex items-center gap-3 rounded-xl border border-[#F2EDE4]/15 bg-[#20232D] p-4 font-mono text-xs uppercase tracking-wider text-[#F2EDE4] transition-colors hover:border-[#849E8B]"
              >
                <FileDown className="h-4 w-4 text-[#849E8B]" />
                Resume PDF
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-col justify-between rounded-2xl border border-[#F2EDE4]/10 bg-[#191C24]/90 p-6 sm:p-8 lg:col-span-6"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#C2A675]">
                Send a Note
              </span>
              <h2 className="mt-2 font-display text-2xl font-medium text-[#F2EDE4]">
                Start a Conversation
              </h2>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs text-[#9B958A]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Recruiter, Collaborator, or Builder"
                    className="focus-ring w-full rounded-xl border border-[#F2EDE4]/15 bg-[#121318] px-4 py-3 text-sm text-[#F2EDE4] placeholder:text-[#6E6A61]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs text-[#9B958A]"
                  >
                    Message or Opportunity
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder="Internship opportunity, collaboration, or inquiry..."
                    className="focus-ring w-full resize-none rounded-xl border border-[#F2EDE4]/15 bg-[#121318] px-4 py-3 text-sm text-[#F2EDE4] placeholder:text-[#6E6A61]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#F2EDE4]/10 pt-5">
              <span className="font-mono text-[11px] text-[#837E74]">
                Opens your mail client to {PROFILE.email}
              </span>
              <button
                type="submit"
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#F2EDE4] px-6 py-3 font-mono text-xs font-medium uppercase tracking-wider text-[#121318] transition-colors hover:bg-[#E2DACB]"
              >
                <Send className="h-3.5 w-3.5" />
                Launch Mail
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
