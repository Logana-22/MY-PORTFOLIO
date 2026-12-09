import { type PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface LightMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
}

export function HeroChainReveal() {
  const [revealed, setRevealed] = useState(false);
  const [revealing, setRevealing] = useState(false);
  const [revealProgress, setRevealProgress] = useState(0); // 0 = natural shadow, 1 = full natural portrait
  const [pullOffset, setPullOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [detentFlash, setDetentFlash] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragStartYRef = useRef<number>(0);
  const pulledDistanceRef = useRef<number>(0);
  const motesRef = useRef<LightMote[]>([]);
  const animTimerRef = useRef<number | null>(null);

  const TRIGGER_THRESHOLD = 36;
  const MAX_PULL = 74;

  // Delicate, slow-drifting warm ambient light motes (zero code, zero sparkles, zero neon)
  const spawnAmbientMotes = () => {
    const canvas = canvasRef.current;
    const w = canvas?.width ?? 460;
    const h = canvas?.height ?? 560;
    const nextMotes: LightMote[] = [];

    for (let i = 0; i < 22; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radiusX = w * (0.08 + Math.random() * 0.24);
      const radiusY = h * (0.12 + Math.random() * 0.32);

      nextMotes.push({
        x: w * 0.45 + Math.cos(angle) * radiusX,
        y: h * 0.5 + Math.sin(angle) * radiusY,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -0.25 - Math.random() * 0.45,
        radius: 1.4 + Math.random() * 2.1,
        alpha: 0.42 + Math.random() * 0.25,
        life: 0,
        maxLife: 1.7 + Math.random() * 1.1,
        color: i % 2 === 0 ? '#EDE3D0' : '#C2A675',
      });
    }
    motesRef.current = nextMotes;
  };

  const triggerToggleReveal = () => {
    if (revealing) return;
    const targetRevealed = !revealed;
    setRevealing(true);
    setDetentFlash(true);
    window.setTimeout(() => setDetentFlash(false), 260);

    if (targetRevealed) {
      spawnAmbientMotes();
    }

    const startVal = targetRevealed ? 0 : 1;
    const endVal = targetRevealed ? 1 : 0;
    const duration = targetRevealed ? 1300 : 700;
    const startTime = performance.now();

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setRevealProgress(startVal + (endVal - startVal) * eased);
      if (t < 1) {
        animTimerRef.current = requestAnimationFrame(step);
      } else {
        setRevealed(targetRevealed);
        setRevealing(false);
      }
    };

    if (animTimerRef.current) cancelAnimationFrame(animTimerRef.current);
    animTimerRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          const list = motesRef.current;
          for (let i = list.length - 1; i >= 0; i--) {
            const m = list[i];
            m.life += dt;
            if (m.life >= m.maxLife) {
              list.splice(i, 1);
              continue;
            }
            m.x += m.vx;
            m.y += m.vy;
            const progress = m.life / m.maxLife;
            const fade = Math.sin(progress * Math.PI);

            const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.radius * 2.2);
            grad.addColorStop(0, m.color);
            grad.addColorStop(1, 'rgba(18,19,24,0)');

            ctx.globalAlpha = m.alpha * fade;
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(m.x, m.y, m.radius * 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.globalAlpha = 1;
        }
      }
      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      if (animTimerRef.current) cancelAnimationFrame(animTimerRef.current);
    };
  }, []);

  const handlePointerDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStartYRef.current = e.clientY;
    pulledDistanceRef.current = 0;
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!isDragging) return;
    const dy = Math.max(0, Math.min(MAX_PULL, e.clientY - dragStartYRef.current));
    pulledDistanceRef.current = dy;
    setPullOffset(dy);
  };

  const finishPull = (e: ReactPointerEvent<HTMLButtonElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }

    const pulled = pulledDistanceRef.current;
    if (pulled >= TRIGGER_THRESHOLD || pulled < 8) {
      if (pulled < 8) {
        setPullOffset(42);
        window.setTimeout(() => setPullOffset(0), 220);
      } else {
        setPullOffset(0);
      }
      triggerToggleReveal();
    } else {
      setPullOffset(0);
    }
  };

  const baseLinks = 18;
  const extraLinks = Math.floor(pullOffset / 10);
  const linkCount = baseLinks + extraLinks;

  // Soft overhead ambient light intensity grows naturally during reveal
  const lightIntensity = 0.08 + revealProgress * 0.42;

  return (
    <div className="relative mx-auto flex h-[430px] w-full max-w-[460px] select-none items-end justify-center sm:h-[520px] lg:h-[560px]">
      {/* Soft Natural Overhead / Ambient Scene Illumination (no body halo, no neon, no box) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 bottom-0 top-4 rounded-full blur-[85px] transition-opacity duration-700"
        style={{
          opacity: lightIntensity,
          background:
            'radial-gradient(ellipse 68% 72% at 48% 36%, rgba(236,227,210,0.28) 0%, rgba(122,150,171,0.12) 48%, transparent 78%)',
        }}
      />

      {/* Delicate Ambient Light Motes Layer */}
      <canvas
        ref={canvasRef}
        width={460}
        height={560}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      />

      {/* Naturally Integrated Portrait / Silhouette — Zero Box, Zero Frame, Zero Edge Outline */}
      <div
        className="relative z-10 flex h-full w-[82%] items-end justify-center"
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, #000 78%, rgba(0,0,0,0.65) 90%, transparent 100%)',
          maskImage: 'linear-gradient(to bottom, #000 78%, rgba(0,0,0,0.65) 90%, transparent 100%)',
        }}
      >
        {/* Base Layer: Natural Charcoal Silhouette */}
        <img
          src={PROFILE.portraitCutoutUrl}
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute bottom-0 max-h-[96%] w-auto object-contain object-bottom"
          style={{
            opacity: Math.max(0, 1 - revealProgress),
            filter: 'brightness(0.05) contrast(1.05)',
          }}
        />

        {/* Revealed Layer: Natural Scene-Lit Portrait */}
        <img
          src={PROFILE.portraitCutoutUrl}
          alt="Logana Latchmi E — Web & AI Developer"
          draggable={false}
          className="relative z-10 max-h-[96%] w-auto object-contain object-bottom"
          style={{
            opacity: revealProgress,
            filter: `brightness(${0.75 + revealProgress * 0.21}) contrast(${1.02}) saturate(${0.92 + revealProgress * 0.08})`,
            clipPath: `inset(${(1 - revealProgress) * 100}% 0 0 0)`,
          }}
        />
      </div>

      {/* Hanging Metallic Pull Chain Beside Silhouette */}
      <div className="absolute right-2 top-0 z-30 flex flex-col items-center sm:right-4">
        <div className="h-2.5 w-5 rounded-b-md border-x border-b border-[#C2A675]/40 bg-[#252730]" />

        <div
          className="flex flex-col items-center transition-transform"
          style={{
            transform: `translateY(${pullOffset * 0.35}px)`,
            transitionDuration: isDragging ? '0ms' : '320ms',
            transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <svg
            width="16"
            height={linkCount * 11 + 6}
            viewBox={`0 0 16 ${linkCount * 11 + 6}`}
            className="overflow-visible drop-shadow-[0_4px_8px_rgba(0,0,0,0.65)]"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="brassLink" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7C6540" />
                <stop offset="45%" stopColor="#DFC79A" />
                <stop offset="100%" stopColor="#866D45" />
              </linearGradient>
            </defs>
            {Array.from({ length: linkCount }).map((_, idx) => {
              const y = idx * 11;
              const isFront = idx % 2 === 0;
              return isFront ? (
                <rect
                  key={idx}
                  x="4.5"
                  y={y}
                  width="7"
                  height="13"
                  rx="3.5"
                  fill="none"
                  stroke="url(#brassLink)"
                  strokeWidth="2"
                />
              ) : (
                <line
                  key={idx}
                  x1="8"
                  y1={y + 1}
                  x2="8"
                  y2={y + 12}
                  stroke="url(#brassLink)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              );
            })}
          </svg>

          <button
            type="button"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={finishPull}
            onPointerCancel={finishPull}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                triggerToggleReveal();
              }
            }}
            aria-label={
              revealed
                ? 'Pull chain to dim portrait back to silhouette'
                : 'Pull chain down to reveal photograph'
            }
            style={{ touchAction: 'none' }}
            className={`focus-ring group -mt-1 flex cursor-grab flex-col items-center rounded-full p-2 active:cursor-grabbing ${
              detentFlash ? 'scale-110' : ''
            } transition-transform duration-150`}
          >
            <span className="block h-3 w-3.5 rounded-t-sm border border-[#DFC79A]/50 bg-gradient-to-r from-[#7C6540] via-[#DFC79A] to-[#866D45]" />
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#C2A675] bg-[#191C24] shadow-[0_6px_18px_rgba(0,0,0,0.7)] transition-colors group-hover:border-[#F2EDE4]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#C2A675] transition-colors group-hover:bg-[#F2EDE4]" />
            </span>

            <span className="mt-2 whitespace-nowrap rounded-full border border-[#F2EDE4]/12 bg-[#191C24]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#D7D0C4] transition-colors group-hover:border-[#C2A675]/60">
              {revealed ? 'Pull • Dim' : 'Pull Chain'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
