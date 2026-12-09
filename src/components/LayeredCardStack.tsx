import { useEffect, useState, type ReactNode } from 'react';
import { motion, type PanInfo } from 'framer-motion';

export interface StackCardMeta {
  id: string;
  number: string;
  title: string;
  subtitle?: string;
  accent: string;
  surfaceTint?: string;
}

interface LayeredCardStackProps<T extends StackCardMeta> {
  items: T[];
  activeIndex: number;
  onSelect: (index: number) => void;
  ariaLabel: string;
  renderCard: (item: T, isActive: boolean) => ReactNode;
  desktopStepX?: number;
  mobileStepY?: number;
  minHeightClass?: string;
}

export function LayeredCardStack<T extends StackCardMeta>({
  items,
  activeIndex,
  onSelect,
  ariaLabel,
  renderCard,
  desktopStepX = 54,
  mobileStepY = 44,
  minHeightClass = 'md:min-h-[510px]',
}: LayeredCardStackProps<T>) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const total = items.length;

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        onSelect((activeIndex + 1) % total);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        onSelect((activeIndex - 1 + total) % total);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, onSelect, total]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -55 || info.velocity.x < -380) {
      onSelect((activeIndex + 1) % total);
    } else if (info.offset.x > 55 || info.velocity.x > 380) {
      onSelect((activeIndex - 1 + total) % total);
    }
  };

  const scaleStepDesktop = total > 4 ? 0.036 : 0.052;
  const scaleStepMobile = total > 4 ? 0.024 : 0.035;
  const totalDesktopOffset = (total - 1) * desktopStepX;
  const totalMobilePeek = (total - 1) * mobileStepY;

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className="relative w-full select-none"
      style={{
        perspective: '1600px',
        paddingBottom: isMobile ? `${totalMobilePeek + 14}px` : `${(total - 1) * 7 + 8}px`,
      }}
    >
      <div className="relative grid grid-cols-1 grid-rows-1 items-stretch">
        {items.map((item, idx) => {
          const depth = (idx - activeIndex + total) % total;
          const isActive = depth === 0;
          const isHovered = !isActive && hoveredIdx === idx;

          const x = isMobile ? 0 : depth * desktopStepX + (isHovered ? 10 : 0);
          const y = isMobile
            ? depth * mobileStepY + (isHovered ? 6 : 0)
            : depth * 6 - (isHovered ? 2 : 0);
          const scale = isMobile
            ? Math.max(0.84, 1 - depth * scaleStepMobile)
            : Math.max(0.78, 1 - depth * scaleStepDesktop + (isHovered ? 0.01 : 0));
          const zIndex = total - depth + (isActive ? 5 : 0);
          const cardBg = item.surfaceTint ?? '#191C24';

          const layerShadow = isActive
            ? '0 30px 75px rgba(0, 0, 0, 0.72), 0 8px 24px rgba(0, 0, 0, 0.45)'
            : `-14px 18px 46px rgba(0, 0, 0, ${Math.min(0.76, 0.48 + depth * 0.06)})`;

          return (
            <motion.div
              key={item.id}
              data-stack-card={item.id}
              data-stack-depth={depth}
              initial={false}
              animate={{
                x,
                y,
                scale,
                opacity: isActive ? 1 : Math.max(0.82, 1 - depth * 0.04),
              }}
              transition={{
                type: 'spring',
                stiffness: 245,
                damping: 27,
                mass: 0.92,
              }}
              drag={isActive ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.14}
              onDragEnd={isActive ? handleDragEnd : undefined}
              style={{
                zIndex,
                width: isMobile ? '100%' : `calc(100% - ${totalDesktopOffset}px)`,
                transformOrigin: isMobile ? 'bottom center' : 'right center',
                backgroundColor: cardBg,
                boxShadow: layerShadow,
              }}
              className={`col-start-1 row-start-1 relative overflow-hidden rounded-2xl border transition-colors duration-300 ${minHeightClass} ${
                isActive
                  ? 'border-[#F2EDE4]/20 cursor-grab active:cursor-grabbing'
                  : isHovered
                    ? 'border-[#C2A675]/60'
                    : 'border-[#F2EDE4]/14'
              }`}
            >
              {/* Subtle top architectural sheen */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2EDE4]/25 to-transparent"
              />

              {/* Active card interior vs background dimmed interior */}
              <div
                aria-hidden={!isActive}
                className={`h-full transition-opacity duration-300 ${
                  isActive ? 'opacity-100' : 'pointer-events-none opacity-25 md:pr-12'
                }`}
              >
                {renderCard(item, isActive)}
              </div>

              {/* Protruding layer edge & clickable selector when positioned behind active card */}
              {!isActive && (
                <button
                  type="button"
                  onClick={() => {
                    setHoveredIdx(null);
                    onSelect(idx);
                  }}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onFocus={() => setHoveredIdx(idx)}
                  onBlur={() => setHoveredIdx(null)}
                  aria-label={`Select ${item.number} ${item.title}`}
                  style={
                    isMobile
                      ? { height: `${mobileStepY}px` }
                      : { width: `${desktopStepX}px` }
                  }
                  className={`focus-ring group absolute z-30 flex cursor-pointer text-left transition-colors duration-200 ${
                    isMobile
                      ? 'inset-x-0 bottom-0 items-center justify-between border-t border-[#F2EDE4]/14 px-4'
                      : 'inset-y-0 right-0 flex-col items-center justify-between border-l border-[#F2EDE4]/12 px-1.5 py-5'
                  }`}
                >
                  {/* Desktop: crisp protruding right vertical spine */}
                  {!isMobile && (
                    <div
                      className="flex h-full w-full flex-col items-center justify-between rounded-r-2xl py-1 transition-colors duration-200"
                      style={{
                        backgroundColor: isHovered ? 'rgba(30, 34, 44, 0.96)' : 'rgba(20, 23, 30, 0.92)',
                      }}
                    >
                      <span
                        className="font-mono text-xs font-semibold tracking-widest transition-colors"
                        style={{ color: isHovered ? '#F2EDE4' : item.accent }}
                      >
                        {item.number}
                      </span>

                      <span
                        className="my-3 h-10 w-[2px] rounded-full transition-all duration-200"
                        style={{
                          backgroundColor: item.accent,
                          opacity: isHovered ? 0.95 : 0.45,
                        }}
                      />

                      <span
                        className="font-display text-xs font-medium tracking-wide text-[#D7D0C4] transition-colors group-hover:text-[#F2EDE4]"
                        style={{
                          writingMode: 'vertical-rl',
                          transform: 'rotate(180deg)',
                          maxHeight: '280px',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.title}
                      </span>
                    </div>
                  )}

                  {/* Mobile: protruding bottom ledge */}
                  {isMobile && (
                    <div
                      className="flex h-full w-full items-center justify-between"
                      style={{
                        backgroundColor: isHovered ? 'rgba(30, 34, 44, 0.96)' : 'rgba(20, 23, 30, 0.95)',
                      }}
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          className="font-mono text-xs font-semibold"
                          style={{ color: item.accent }}
                        >
                          {item.number}
                        </span>
                        <span
                          className="h-3 w-px"
                          style={{ backgroundColor: item.accent, opacity: 0.5 }}
                        />
                        <span className="truncate font-display text-xs font-medium text-[#F2EDE4]">
                          {item.title}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-[#B7B0A4]">
                        Bring Front
                      </span>
                    </div>
                  )}
                </button>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
