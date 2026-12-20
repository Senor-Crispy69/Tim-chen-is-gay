import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BRAND_DATA,
  HERO_FILMSTRIP_FRAMES,
  HERO_WALL_PRINTS,
} from '@/data/siteData';
import type { MediaAsset } from '@/types/site';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { SocialPill } from '@/components/brand/SocialHandles';
import { ProgressiveBlurImage } from '@/components/ui/ProgressiveBlurImage';
import { useSmoothScroll } from '@/motion/SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger);

interface HeroCollageSectionProps {
  onSelectFrame: (asset: MediaAsset) => void;
}

const WALL_PLACEMENTS = [
  { cls: 'left-[1%] top-[7%] w-[21vw] max-w-[260px] -rotate-6 z-10', dx: -26, dy: -68, rot: -10, ratio: 1.38 },
  { cls: 'left-[22%] top-[4%] w-[18vw] max-w-[220px] rotate-3 z-0 opacity-70', dx: -10, dy: -42, rot: 7, ratio: 1.35 },
  { cls: 'right-[22%] top-[5%] w-[19vw] max-w-[235px] -rotate-2 z-0 opacity-72', dx: 12, dy: -48, rot: -6, ratio: 1.42 },
  { cls: 'right-[1%] top-[8%] w-[21vw] max-w-[265px] rotate-5 z-10', dx: 28, dy: -74, rot: 10, ratio: 0.78 },
  { cls: 'left-[0.5%] top-[34%] w-[16vw] max-w-[200px] rotate-4 z-10', dx: -30, dy: -28, rot: 8, ratio: 0.74 },
  { cls: 'left-[15%] top-[38%] w-[15vw] max-w-[185px] -rotate-3 z-0 opacity-62', dx: -14, dy: 24, rot: -7, ratio: 0.8 },
  { cls: 'right-[15%] top-[37%] w-[15vw] max-w-[190px] rotate-3 z-0 opacity-62', dx: 16, dy: 22, rot: 7, ratio: 0.78 },
  { cls: 'right-[0.5%] top-[36%] w-[16vw] max-w-[205px] -rotate-5 z-10', dx: 30, dy: -32, rot: -9, ratio: 0.76 },
  { cls: 'left-[2%] bottom-[13%] w-[18vw] max-w-[225px] -rotate-3 z-10', dx: -22, dy: 34, rot: -7, ratio: 0.84 },
  { cls: 'left-[23%] bottom-[12%] w-[16vw] max-w-[195px] rotate-2 z-0 opacity-68', dx: -8, dy: 44, rot: 6, ratio: 0.78 },
  { cls: 'right-[23%] bottom-[13%] w-[16vw] max-w-[195px] -rotate-3 z-0 opacity-68', dx: 8, dy: 42, rot: -7, ratio: 0.78 },
  { cls: 'right-[2%] bottom-[13%] w-[18vw] max-w-[225px] rotate-4 z-10', dx: 24, dy: 36, rot: 8, ratio: 0.82 },
] as const;

export function HeroCollageSection({ onSelectFrame }: HeroCollageSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stripTrackRef = useRef<HTMLDivElement | null>(null);
  const wallRef = useRef<HTMLDivElement | null>(null);
  const centerRef = useRef<HTMLDivElement | null>(null);
  const { velocityRef, reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    const strip = stripTrackRef.current;
    const wall = wallRef.current;
    const center = centerRef.current;
    if (!section || !strip || reducedMotion) return;

    const ctx = gsap.context(() => {
      const stripLoop = gsap.to(strip, {
        xPercent: -50,
        duration: 40,
        ease: 'none',
        repeat: -1,
      });

      const smoothScale = gsap.quickTo(stripLoop, 'timeScale', {
        duration: 0.45,
        ease: 'power2.out',
      });

      const velocityTicker = () => {
        const vel = velocityRef.current;
        const clamped = Math.max(-4.5, Math.min(4.5, vel * 0.14));
        const targetScale = Math.abs(clamped) > 0.08 ? 1 + Math.abs(clamped) * 0.85 : 1;
        smoothScale(vel < -0.5 ? -targetScale : targetScale);
      };

      gsap.ticker.add(velocityTicker);

      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          if (entry.isIntersecting) stripLoop.play();
          else stripLoop.pause();
        },
        { threshold: 0.05 }
      );
      observer.observe(section);

      if (wall) {
        const cards = wall.querySelectorAll<HTMLElement>('[data-collage-card]');
        cards.forEach((card) => {
          const dy = Number(card.dataset.dy ?? -40);
          const dx = Number(card.dataset.dx ?? 0);
          const rot = Number(card.dataset.rot ?? 0);
          gsap.to(card, {
            x: dx,
            y: dy,
            rotation: rot,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.55,
              onToggle: (self) => {
                card.style.willChange = self.isActive ? 'transform' : 'auto';
              },
            },
          });
        });
      }

      if (center) {
        gsap.to(center, {
          y: 38,
          scale: 0.95,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom 20%',
            scrub: 0.45,
          },
        });
      }

      return () => {
        gsap.ticker.remove(velocityTicker);
        observer.disconnect();
      };
    }, section);

    return () => ctx.revert();
  }, [reducedMotion, velocityRef]);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Hero photo collage exhibition"
      className="contact-sheet-grid relative flex min-h-screen flex-col justify-between overflow-x-clip bg-[var(--bg-void)] pt-20 transition-colors duration-300 sm:pt-24"
    >
      {/* Desktop 12-print wall-to-wall collage mosaic */}
      <div
        ref={wallRef}
        className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block"
      >
        {HERO_WALL_PRINTS.map((asset, idx) => {
          const p = WALL_PLACEMENTS[idx] ?? WALL_PLACEMENTS[0];
          return (
            <div
              key={asset.slug}
              data-collage-card
              data-dx={p.dx}
              data-dy={p.dy}
              data-rot={p.rot}
              className={`absolute ${p.cls}`}
            >
              <button
                type="button"
                onClick={() => onSelectFrame(asset)}
                className="collage-print pointer-events-auto block w-full !p-1 !pb-2.5 text-left transition-transform duration-300 hover:z-30 hover:scale-[1.05]"
                aria-label={`Inspect ${asset.frameCode}`}
              >
                <ProgressiveBlurImage
                  asset={asset}
                  variant="rail"
                  priority={idx < 4}
                  aspectRatioOverride={p.ratio}
                  className="w-full rounded-[2px]"
                />
                <span className="mt-1 block whitespace-nowrap font-mono-tech text-[8px] tracking-[0.14em] text-[var(--ink-muted)]">
                  {asset.frameCode}
                </span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Soft radial backdrop behind floating centerpiece mark (no border box) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{ background: 'var(--hero-vignette)' }}
      />

      {/* Minimal unboxed centerpiece emblem + handles */}
      <div
        ref={centerRef}
        className="relative z-20 mx-auto flex w-full max-w-2xl flex-1 flex-col items-center justify-center px-4 pb-8 text-center"
      >
        <BrandLogo variant="hero" className="mb-1" />

        <h1
          className="font-display text-[clamp(2.15rem,9vw,5.4rem)] font-extrabold uppercase leading-[0.94] tracking-[-0.03em] text-[var(--ink-primary)]"
          style={{ textShadow: 'var(--hero-title-shadow)' }}
        >
          tcflickz
        </h1>
        <p className="font-serif-editorial mt-1.5 text-xl italic tracking-wide text-[var(--accent-amber)] sm:text-2xl">
          {BRAND_DATA.owner} — Philadelphia Visual Archive
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <SocialPill platform="instagram" />
          <SocialPill platform="tiktok" />
        </div>

        {/* Mobile dense 6-print overlapping collage wall */}
        <div className="mt-7 grid w-full max-w-sm grid-cols-3 gap-1.5 md:hidden">
          {HERO_WALL_PRINTS.slice(0, 6).map((asset, idx) => (
            <button
              key={`mob-${asset.slug}`}
              type="button"
              onClick={() => onSelectFrame(asset)}
              className={`collage-print !p-1 !pb-2 text-left ${
                idx % 3 === 0 ? '-rotate-2' : idx % 3 === 2 ? 'rotate-2' : 'rotate-0'
              }`}
              aria-label={`Inspect ${asset.frameCode}`}
            >
              <ProgressiveBlurImage
                asset={asset}
                variant="rail"
                priority={idx < 3}
                aspectRatioOverride={0.78}
                className="w-full rounded-[2px]"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Full-bleed bottom velocity-reactive 35mm filmstrip */}
      <div className="relative z-20 border-t border-[var(--border-hairline)] bg-[var(--bg-strip)] py-2.5 transition-colors duration-300">
        <div className="mask-rail-horizontal overflow-hidden">
          <div ref={stripTrackRef} className="flex w-max items-center gap-2.5 pr-2.5">
            {[...HERO_FILMSTRIP_FRAMES, ...HERO_FILMSTRIP_FRAMES].map((asset, idx) => (
              <button
                key={`${asset.slug}-${idx}`}
                type="button"
                onClick={() => onSelectFrame(asset)}
                className="group flex w-32 shrink-0 flex-col rounded-[2px] border border-[var(--border-hairline)] bg-[var(--bg-paper)] p-1 pb-1.5 text-left transition-colors hover:border-[var(--accent-amber)] sm:w-40"
                aria-label={`Open ${asset.frameCode} in lightbox`}
              >
                <ProgressiveBlurImage
                  asset={asset}
                  variant="rail"
                  aspectRatioOverride={1.45}
                  className="w-full rounded-[1px]"
                />
                <span className="mt-1 font-mono-tech text-[8px] tracking-[0.14em] text-[var(--ink-muted)]">
                  {asset.frameCode}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
