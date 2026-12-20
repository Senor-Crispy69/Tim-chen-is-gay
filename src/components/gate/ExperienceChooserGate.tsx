import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { getAssetByIndex } from '@/data/siteData';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { useTheme, type ThemeMode } from '@/theme/ThemeProvider';
import { useSmoothScroll } from '@/motion/SmoothScrollProvider';

const DARK_GATE_PRINTS = [
  { index: 17, cls: 'left-[4%] top-[8%] w-[34%] max-w-[205px] -rotate-6' },
  { index: 23, cls: 'right-[5%] top-[14%] w-[28%] max-w-[165px] rotate-4 hidden sm:block' },
  { index: 2, cls: 'left-[6%] bottom-[9%] w-[32%] max-w-[195px] rotate-3' },
  { index: 41, cls: 'right-[6%] bottom-[11%] w-[27%] max-w-[160px] -rotate-5 hidden sm:block' },
] as const;

const LIGHT_GATE_PRINTS = [
  { index: 91, cls: 'left-[5%] top-[12%] w-[29%] max-w-[175px] -rotate-4 hidden sm:block' },
  { index: 3, cls: 'right-[4%] top-[8%] w-[34%] max-w-[200px] rotate-5' },
  { index: 31, cls: 'left-[6%] bottom-[10%] w-[28%] max-w-[165px] rotate-3 hidden sm:block' },
  { index: 5, cls: 'right-[6%] bottom-[9%] w-[33%] max-w-[200px] -rotate-4' },
] as const;

export function ExperienceChooserGate() {
  const { gateOpen, setTheme, chooseExperience } = useTheme();
  const { pauseScroll, resumeScroll, reducedMotion } = useSmoothScroll();
  const [hovered, setHovered] = useState<ThemeMode | null>(null);
  const [exiting, setExiting] = useState<boolean>(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const leftPaneRef = useRef<HTMLButtonElement | null>(null);
  const rightPaneRef = useRef<HTMLButtonElement | null>(null);
  const badgeRef = useRef<HTMLDivElement | null>(null);
  const seamRef = useRef<HTMLDivElement | null>(null);
  const footerBadgeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!gateOpen) return;
    setExiting(false);
    pauseScroll();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflow;
      resumeScroll();
    };
  }, [gateOpen, pauseScroll, resumeScroll]);

  const handlePick = useCallback(
    (mode: ThemeMode) => {
      if (exiting) return;
      setExiting(true);
      setTheme(mode);

      if (reducedMotion || !leftPaneRef.current || !rightPaneRef.current) {
        if (rootRef.current) {
          gsap.to(rootRef.current, {
            opacity: 0,
            duration: 0.16,
            onComplete: () => chooseExperience(mode),
          });
        } else {
          chooseExperience(mode);
        }
        return;
      }

      const left = leftPaneRef.current;
      const right = rightPaneRef.current;
      const badge = badgeRef.current;
      const seam = seamRef.current;
      const footerBadge = footerBadgeRef.current;

      left.style.willChange = 'transform';
      right.style.willChange = 'transform';

      const tl = gsap.timeline({
        onComplete: () => {
          left.style.willChange = 'auto';
          right.style.willChange = 'auto';
          chooseExperience(mode);
        },
      });

      const fadeTargets = [badge, seam, footerBadge].filter(Boolean);
      if (fadeTargets.length > 0) {
        tl.to(fadeTargets, {
          opacity: 0,
          y: -12,
          duration: 0.22,
          ease: 'power2.in',
        });
      }

      tl.to(
        left,
        {
          xPercent: -102,
          duration: 0.72,
          ease: 'expo.inOut',
        },
        '-=0.04'
      );

      tl.to(
        right,
        {
          xPercent: 102,
          duration: 0.72,
          ease: 'expo.inOut',
        },
        '<'
      );
    },
    [chooseExperience, exiting, reducedMotion, setTheme]
  );

  if (!gateOpen) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Choose your viewing experience"
      className="fixed inset-0 z-[95] overflow-hidden select-none"
    >
      <div className="grid h-full w-full grid-cols-2">
        {/* LEFT HALF: DARKROOM MODE */}
        <button
          ref={leftPaneRef}
          type="button"
          onClick={() => handlePick('dark')}
          onMouseEnter={() => setHovered('dark')}
          onMouseLeave={() => setHovered(null)}
          aria-label="Choose Dark viewing experience"
          className="group relative flex h-full w-full cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#050505] px-3 text-center outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#e8a838]"
          style={{
            backgroundImage:
              'radial-gradient(rgba(245, 242, 235, 0.085) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        >
          {/* Corner darkroom prints */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {DARK_GATE_PRINTS.map((p) => {
              const asset = getAssetByIndex(p.index);
              return (
                <div
                  key={`gate-dark-${p.index}`}
                  className={`absolute rounded-[3px] border border-[#f5f2eb]/16 bg-[#0d0d12] p-1 pb-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.8)] transition-all duration-500 ease-out ${p.cls} ${
                    hovered === 'dark'
                      ? 'opacity-72 scale-[1.03]'
                      : hovered === 'light'
                      ? 'opacity-28 scale-[0.98]'
                      : 'opacity-48'
                  }`}
                >
                  <img
                    src={asset.railSrc}
                    alt=""
                    loading="eager"
                    decoding="async"
                    className="aspect-[4/3] w-full rounded-[2px] object-cover"
                  />
                </div>
              );
            })}
          </div>

          {/* Radial focus veil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 52%, rgba(5,5,5,0.88) 0%, rgba(5,5,5,0.62) 38%, rgba(5,5,5,0.18) 76%)',
            }}
          />

          <div
            className={`relative z-10 flex flex-col items-center transition-transform duration-500 ease-out ${
              hovered === 'dark' ? 'scale-[1.04]' : 'scale-100'
            }`}
          >
            <BrandLogo variant="hero" tone="light-on-dark" className="!h-14 sm:!h-20" />
            <span className="font-mono-tech mt-2 text-[9px] uppercase tracking-[0.24em] text-[#e8a838] sm:text-[10px]">
              01 // Darkroom
            </span>
            <span className="font-display mt-1 text-3xl font-extrabold uppercase tracking-[-0.03em] text-[#f5f2eb] sm:text-6xl md:text-7xl">
              Dark
            </span>
            <span className="font-serif-editorial mt-1 text-sm italic text-[#b5bac7] sm:text-xl">
              Obsidian &amp; Silver-Halide
            </span>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#f5f2eb]/22 bg-[#101016]/88 px-3.5 py-1.5 font-mono-tech text-[9px] uppercase tracking-[0.18em] text-[#f5f2eb] transition-colors duration-200 group-hover:border-[#e8a838] group-hover:text-[#e8a838] sm:mt-6 sm:px-5 sm:py-2 sm:text-[11px]">
              Enter Dark
              <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-3.5 sm:w-3.5" />
            </span>
          </div>
        </button>

        {/* RIGHT HALF: DAYLIGHT GALLERY MODE */}
        <button
          ref={rightPaneRef}
          type="button"
          onClick={() => handlePick('light')}
          onMouseEnter={() => setHovered('light')}
          onMouseLeave={() => setHovered(null)}
          aria-label="Choose Light viewing experience"
          className="group relative flex h-full w-full cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#f5f1e8] px-3 text-center outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#b06708]"
          style={{
            backgroundImage: 'radial-gradient(rgba(18, 18, 22, 0.09) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        >
          {/* Corner white-matted museum prints */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {LIGHT_GATE_PRINTS.map((p) => {
              const asset = getAssetByIndex(p.index);
              return (
                <div
                  key={`gate-light-${p.index}`}
                  className={`absolute rounded-[3px] border border-[#121216]/12 bg-white p-1 pb-2.5 shadow-[0_18px_42px_rgba(28,22,14,0.16)] transition-all duration-500 ease-out ${p.cls} ${
                    hovered === 'light'
                      ? 'opacity-82 scale-[1.03]'
                      : hovered === 'dark'
                      ? 'opacity-32 scale-[0.98]'
                      : 'opacity-56'
                  }`}
                >
                  <img
                    src={asset.railSrc}
                    alt=""
                    loading="eager"
                    decoding="async"
                    className="aspect-[4/3] w-full rounded-[2px] object-cover"
                  />
                </div>
              );
            })}
          </div>

          {/* Radial focus veil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 52%, rgba(245,241,232,0.92) 0%, rgba(245,241,232,0.68) 38%, rgba(245,241,232,0.16) 76%)',
            }}
          />

          <div
            className={`relative z-10 flex flex-col items-center transition-transform duration-500 ease-out ${
              hovered === 'light' ? 'scale-[1.04]' : 'scale-100'
            }`}
          >
            <BrandLogo variant="hero" tone="dark-on-light" className="!h-14 sm:!h-20" />
            <span className="font-mono-tech mt-2 text-[9px] uppercase tracking-[0.24em] text-[#b06708] sm:text-[10px]">
              02 // Gallery
            </span>
            <span className="font-display mt-1 text-3xl font-extrabold uppercase tracking-[-0.03em] text-[#121216] sm:text-6xl md:text-7xl">
              Light
            </span>
            <span className="font-serif-editorial mt-1 text-sm italic text-[#525663] sm:text-xl">
              Warm Archival Rag Paper
            </span>
            <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#121216]/20 bg-white/88 px-3.5 py-1.5 font-mono-tech text-[9px] uppercase tracking-[0.18em] text-[#121216] shadow-sm transition-colors duration-200 group-hover:border-[#b06708] group-hover:text-[#b06708] sm:mt-6 sm:px-5 sm:py-2 sm:text-[11px]">
              Enter Light
              <ArrowRight className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-3.5 sm:w-3.5" />
            </span>
          </div>
        </button>
      </div>

      {/* Vertical Split Seam */}
      <div
        ref={seamRef}
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-1/2 top-0 z-20 w-px -translate-x-1/2 bg-gradient-to-b from-white/30 via-[#e8a838]/65 to-black/30"
      />

      {/* Top Floating "Choose your viewing experience" Medallion (stays clear of DARK/LIGHT on 390px mobile) */}
      <div
        ref={badgeRef}
        className="pointer-events-none absolute left-1/2 top-6 z-30 w-max max-w-[92vw] -translate-x-1/2 sm:top-10"
      >
        <div className="rounded-full border border-white/20 bg-[#0c0c10]/84 px-5 py-2.5 text-center shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-2xl sm:px-8 sm:py-3.5">
          <p className="font-mono-tech text-[8px] uppercase tracking-[0.26em] text-[#e8a838] sm:text-[10px]">
            tcflickz • Tim Chen
          </p>
          <h2 className="font-serif-editorial mt-0.5 text-lg italic tracking-wide text-[#f5f2eb] sm:text-2xl md:text-[1.7rem]">
            Choose your viewing experience
          </h2>
        </div>
      </div>

      {/* Bottom subtle exhibition note */}
      <div
        ref={footerBadgeRef}
        className="pointer-events-none absolute bottom-5 left-1/2 z-30 w-max max-w-[92vw] -translate-x-1/2 rounded-full border border-white/15 bg-[#0c0c10]/78 px-4 py-1 font-mono-tech text-[8px] uppercase tracking-[0.22em] text-[#d2d5df] backdrop-blur-xl sm:text-[9px]"
      >
        100-Frame Exhibition • Switch Anytime
      </div>
    </div>
  );
}
