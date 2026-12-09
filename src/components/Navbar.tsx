import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, DoorOpen, Menu, X } from 'lucide-react';
import type { RoutePath } from '../data/portfolioData';

interface NavbarProps {
  currentRoute: RoutePath;
  onNavigate: (to: RoutePath) => void;
  onBack: () => void;
}

const NAV_ITEMS: { label: string; route: RoutePath }[] = [
  { label: 'Home', route: '/' },
  { label: 'About', route: '/about' },
  { label: 'Projects', route: '/projects' },
  { label: 'Skills', route: '/skills' },
  { label: 'Achievements', route: '/achievements' },
  { label: 'My Story', route: '/story' },
  { label: 'Contact', route: '/contact' },
];

export function Navbar({ currentRoute, onNavigate, onBack }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const isProjectDetail = currentRoute.startsWith('/projects/') && currentRoute !== '/projects';
  const showBack = currentRoute !== '/';

  const isActive = (itemRoute: RoutePath) => {
    if (itemRoute === '/projects' && isProjectDetail) return true;
    return currentRoute === itemRoute;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#F2EDE4]/10 bg-[#121318]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <div className="flex items-center gap-3">
          {showBack && (
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back"
              className="focus-ring inline-flex items-center gap-1.5 rounded-full border border-[#F2EDE4]/15 bg-[#191C24] px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-[#B7B0A4] transition-colors hover:border-[#C2A675]/60 hover:text-[#F2EDE4]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#C2A675]" />
              <span className="hidden sm:inline">Back</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="focus-ring group flex items-center gap-2.5 rounded-lg text-left"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#F2EDE4]/15 bg-[#191C24] font-display text-sm font-semibold text-[#F2EDE4] transition-colors group-hover:border-[#C2A675]/60">
              L.
            </span>
            <div className="leading-tight">
              <span className="block font-display text-sm font-medium tracking-wide text-[#F2EDE4]">
                Logana Latchmi E
              </span>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#B7B0A4] sm:block">
                Web & AI Developer
              </span>
            </div>
          </button>
        </div>

        {/* Clean Horizontal Navigation (7 items matching specification) */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.route);
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className={`focus-ring relative rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                  active ? 'text-[#F2EDE4]' : 'text-[#9B958A] hover:text-[#F2EDE4]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 36 }}
                    className="absolute inset-0 rounded-full border border-[#F2EDE4]/15 bg-[#1F222C]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Doors Portal Toggle + Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate('/doors')}
            className={`focus-ring inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
              currentRoute === '/doors'
                ? 'border-[#C2A675] bg-[#C2A675]/15 text-[#F2EDE4]'
                : 'border-[#F2EDE4]/15 bg-[#191C24] text-[#D7D0C4] hover:border-[#C2A675]/60 hover:text-[#F2EDE4]'
            }`}
          >
            <DoorOpen className="h-3.5 w-3.5 text-[#C2A675]" />
            <span>Doors</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="focus-ring flex h-9 w-9 items-center justify-center rounded-lg border border-[#F2EDE4]/15 bg-[#191C24] text-[#F2EDE4] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#F2EDE4]/10 bg-[#15171E] lg:hidden"
          >
            <div className="grid grid-cols-2 gap-2 p-4 sm:grid-cols-3">
              {NAV_ITEMS.map((item) => {
                const active = isActive(item.route);
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => onNavigate(item.route)}
                    className={`focus-ring flex items-center justify-between rounded-xl border px-3.5 py-2.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                      active
                        ? 'border-[#C2A675]/60 bg-[#1F222C] text-[#F2EDE4]'
                        : 'border-[#F2EDE4]/10 bg-[#191C24] text-[#B7B0A4] hover:text-[#F2EDE4]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-[#C2A675]" />}
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
