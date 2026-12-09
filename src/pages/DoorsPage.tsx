import { Suspense, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { DOORS, type DoorConfig, type RoutePath } from '../data/portfolioData';
import { ThreeDoorsScene } from '../components/ThreeDoorsScene';

interface DoorsPageProps {
  onNavigate: (to: RoutePath) => void;
}

export function DoorsPage({ onNavigate }: DoorsPageProps) {
  const [hoveredLegendIndex, setHoveredLegendIndex] = useState<number | null>(null);
  const [directHoverIndex, setDirectHoverIndex] = useState<number | null>(null);
  const [openingIndex, setOpeningIndex] = useState<number | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number>(0);
  const [isCompact, setIsCompact] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );

  useEffect(() => {
    const onResize = () => setIsCompact(window.innerWidth < 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, []);

  const handleOpenDoor = useCallback(
    (door: DoorConfig, index: number) => {
      if (openingIndex !== null) return;
      setFocusedIndex(index);
      setOpeningIndex(index);
      document.body.style.cursor = 'auto';
      window.setTimeout(() => {
        onNavigate(door.route);
      }, 1150);
    },
    [openingIndex, onNavigate]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (openingIndex !== null) return;
      if (e.key === 'ArrowRight') {
        setFocusedIndex((prev) => {
          const next = (prev + 1) % DOORS.length;
          setHoveredLegendIndex(next);
          return next;
        });
      } else if (e.key === 'ArrowLeft') {
        setFocusedIndex((prev) => {
          const next = (prev - 1 + DOORS.length) % DOORS.length;
          setHoveredLegendIndex(next);
          return next;
        });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openingIndex]);

  const activeIndex = directHoverIndex ?? hoveredLegendIndex ?? focusedIndex;
  const activeDoor = DOORS[activeIndex];

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden py-6 sm:py-8">
      {/* Top Heading */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C2A675]">
              Architectural Gallery
            </span>
            <h1 className="mt-1.5 font-display text-2xl font-medium tracking-tight text-[#F2EDE4] sm:text-4xl">
              Magic Happens Behind the Doors
            </h1>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[#B7B0A4] sm:text-sm">
            Each arched doorway opens into a dedicated corridor. Hover a door to preview its threshold, or click to step through.
          </p>
        </div>
      </div>

      {/* Real Three.js 3D Doors Viewport */}
      <div className="relative mx-auto my-2 h-[440px] w-full max-w-7xl px-2 sm:h-[500px] sm:px-6 lg:h-[540px]">
        <div className="h-full w-full overflow-hidden rounded-2xl border border-[#F2EDE4]/10 bg-[#121318]">
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center font-mono text-xs uppercase tracking-[0.2em] text-[#B7B0A4]">
                Preparing 3D Doors...
              </div>
            }
          >
            <ThreeDoorsScene
              doors={DOORS}
              hoveredLegendIndex={hoveredLegendIndex}
              openingIndex={openingIndex}
              focusedIndex={focusedIndex}
              isCompactViewport={isCompact}
              onDirectHover={setDirectHoverIndex}
              onSelect={handleOpenDoor}
            />
          </Suspense>
        </div>

        {/* Mobile Prev / Next Camera Controls */}
        {isCompact && openingIndex === null && (
          <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between">
            <button
              type="button"
              aria-label="Previous 3D door"
              onClick={() => {
                const next = (focusedIndex - 1 + DOORS.length) % DOORS.length;
                setFocusedIndex(next);
                setHoveredLegendIndex(next);
              }}
              className="pointer-events-auto focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-[#F2EDE4]/20 bg-[#121318]/80 text-[#F2EDE4] backdrop-blur-sm"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next 3D door"
              onClick={() => {
                const next = (focusedIndex + 1) % DOORS.length;
                setFocusedIndex(next);
                setHoveredLegendIndex(next);
              }}
              className="pointer-events-auto focus-ring flex h-10 w-10 items-center justify-center rounded-full border border-[#F2EDE4]/20 bg-[#121318]/80 text-[#F2EDE4] backdrop-blur-sm"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>

      {/* Independent Doorway Selector Bar */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4 lg:gap-4">
          {DOORS.map((door, idx) => {
            const highlighted =
              directHoverIndex === idx ||
              hoveredLegendIndex === idx ||
              (isCompact && focusedIndex === idx);
            const opening = openingIndex === idx;
            return (
              <button
                key={door.id}
                type="button"
                disabled={openingIndex !== null}
                onMouseEnter={() => {
                  setHoveredLegendIndex(idx);
                  setFocusedIndex(idx);
                }}
                onMouseLeave={() => setHoveredLegendIndex(null)}
                onFocus={() => {
                  setHoveredLegendIndex(idx);
                  setFocusedIndex(idx);
                }}
                onBlur={() => setHoveredLegendIndex(null)}
                onClick={() => handleOpenDoor(door, idx)}
                aria-label={`Open ${door.title} door (${door.finishName})`}
                className={`focus-ring group flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all duration-200 disabled:cursor-default ${
                  highlighted || opening
                    ? 'border-[#C2A675]/60 bg-[#1D202A]'
                    : 'border-[#F2EDE4]/10 bg-[#171921]/90 hover:border-[#F2EDE4]/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full border border-[#F2EDE4]/20"
                      style={{ backgroundColor: door.doorColor }}
                    />
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B7B0A4]">
                      Door {door.number}
                    </span>
                  </div>
                  <ArrowRight
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      highlighted ? 'translate-x-0.5 text-[#C2A675]' : 'text-[#837E74]'
                    }`}
                  />
                </div>

                <div className="mt-2">
                  <p className="font-display text-sm font-medium text-[#F2EDE4] sm:text-base">
                    {door.title}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] text-[#9B958A]">{door.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#F2EDE4]/10 pt-3 font-mono text-[11px] text-[#9B958A]">
          <span>
            {activeDoor.finishName} Finish — {activeDoor.summary}
          </span>
          <span className="text-[#C2A675]">
            {openingIndex !== null
              ? `Stepping through ${DOORS[openingIndex].title}...`
              : 'Hover or click any door independently'}
          </span>
        </div>
      </div>

      {/* Smooth Corridor-Entry Dissolve After Door Swings Open & Camera Walks In */}
      <AnimatePresence>
        {openingIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.42, delay: 0.72 }}
            className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-[#121318]"
          >
            <div className="text-center">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#C2A675]">
                Door {DOORS[openingIndex].number} • {DOORS[openingIndex].finishName}
              </p>
              <p className="mt-2 font-display text-2xl font-medium text-[#F2EDE4]">
                {DOORS[openingIndex].title}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
