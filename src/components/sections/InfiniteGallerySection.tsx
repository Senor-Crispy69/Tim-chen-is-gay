import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  ALL_PORTFOLIO_FRAMES,
  LANDSCAPE_FRAMES,
  PORTRAIT_FRAMES,
  SCROLL_RAIL_COLUMNS_4,
} from '@/data/siteData';
import type { MediaAsset } from '@/types/site';
import { ProgressiveBlurImage } from '@/components/ui/ProgressiveBlurImage';
import { useSmoothScroll } from '@/motion/SmoothScrollProvider';

interface InfiniteGallerySectionProps {
  onSelectFrame: (asset: MediaAsset) => void;
}

type OrientationFilter = 'all' | 'portrait' | 'landscape';

export function InfiniteGallerySection({ onSelectFrame }: InfiniteGallerySectionProps) {
  const [filter, setFilter] = useState<OrientationFilter>('all');

  const wallRef = useRef<HTMLDivElement | null>(null);
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mobileRowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { velocityRef, reducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (reducedMotion) return;
    const wall = wallRef.current;
    if (!wall) return;

    const ctx = gsap.context(() => {
      const timelines: gsap.core.Tween[] = [];

      // Desktop 4-column opposing vertical velocity wall
      colRefs.current.forEach((col, idx) => {
        if (!col) return;
        const moveDown = idx % 2 === 1;
        const duration = 48 + idx * 7;
        const tw = moveDown
          ? gsap.fromTo(col, { yPercent: -50 }, { yPercent: 0, duration, ease: 'none', repeat: -1 })
          : gsap.to(col, { yPercent: -50, duration, ease: 'none', repeat: -1 });
        timelines.push(tw);
      });

      // Mobile 3 opposing horizontal photo ribbons
      mobileRowRefs.current.forEach((row, idx) => {
        if (!row) return;
        const moveRight = idx === 1;
        const duration = 30 + idx * 5;
        const tw = moveRight
          ? gsap.fromTo(row, { xPercent: -50 }, { xPercent: 0, duration, ease: 'none', repeat: -1 })
          : gsap.to(row, { xPercent: -50, duration, ease: 'none', repeat: -1 });
        timelines.push(tw);
      });

      const scalers = timelines.map((tw) =>
        gsap.quickTo(tw, 'timeScale', { duration: 0.45, ease: 'power2.out' })
      );

      const modVelocity = () => {
        const vel = velocityRef.current;
        const boost = Math.min(4.2, Math.abs(vel) * 0.16);
        const target = boost > 0.12 ? 1 + boost : 1;
        const signed = vel < -0.6 ? -target : target;
        scalers.forEach((fn) => fn(signed));
      };

      gsap.ticker.add(modVelocity);

      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          timelines.forEach((tw) => {
            if (entry.isIntersecting) tw.play();
            else tw.pause();
          });
        },
        { threshold: 0.04 }
      );
      observer.observe(wall);

      return () => {
        gsap.ticker.remove(modVelocity);
        observer.disconnect();
      };
    }, wall);

    return () => ctx.revert();
  }, [reducedMotion, velocityRef]);

  const filteredFrames = useMemo(() => {
    if (filter === 'portrait') return PORTRAIT_FRAMES;
    if (filter === 'landscape') return LANDSCAPE_FRAMES;
    return ALL_PORTFOLIO_FRAMES;
  }, [filter]);

  return (
    <div id="gallery" className="relative bg-[var(--bg-void)] py-10 transition-colors duration-300 sm:py-14">
      {/* Stage A: Edge-to-edge 4-column opposing kinetic photo wall */}
      <div ref={wallRef} className="mx-auto max-w-[1600px] px-2 sm:px-4">
        <div className="mb-4 flex items-center justify-between px-1 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
          <span className="text-[var(--accent-amber)]">02 // Kinetic Photo Stream</span>
          <span>44 Active Loop Frames</span>
        </div>

        {/* Desktop 4-column wall */}
        <div className="mask-rail-vertical relative hidden h-[820px] overflow-hidden md:grid md:grid-cols-4 md:gap-3 lg:gap-4">
          {SCROLL_RAIL_COLUMNS_4.map((colFrames, colIdx) => (
            <div key={`rail-col-${colIdx}`} className="relative h-full overflow-hidden">
              <div
                ref={(el) => {
                  colRefs.current[colIdx] = el;
                }}
                className="flex flex-col gap-3 pb-3 lg:gap-4 lg:pb-4"
              >
                {[...colFrames, ...colFrames].map((asset, itemIdx) => (
                  <button
                    key={`${asset.slug}-${colIdx}-${itemIdx}`}
                    type="button"
                    onClick={() => onSelectFrame(asset)}
                    className="collage-print block w-full shrink-0 !p-1 !pb-2 text-left transition-transform duration-300 hover:scale-[1.018]"
                    aria-label={`Inspect frame ${asset.frameCode}`}
                  >
                    <ProgressiveBlurImage
                      asset={asset}
                      variant="rail"
                      aspectRatioOverride={(itemIdx + colIdx) % 3 === 0 ? 0.7 : 0.8}
                      className="w-full rounded-[2px]"
                    />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Mobile 3 opposing horizontal photo ribbons */}
        <div className="space-y-2.5 md:hidden">
          {SCROLL_RAIL_COLUMNS_4.slice(0, 3).map((rowFrames, rowIdx) => (
            <div key={`mob-row-${rowIdx}`} className="mask-rail-horizontal overflow-hidden">
              <div
                ref={(el) => {
                  mobileRowRefs.current[rowIdx] = el;
                }}
                className="flex w-max gap-2 pr-2"
              >
                {[...rowFrames.slice(0, 9), ...rowFrames.slice(0, 9)].map((asset, idx) => (
                  <button
                    key={`m-${rowIdx}-${asset.slug}-${idx}`}
                    type="button"
                    onClick={() => onSelectFrame(asset)}
                    className="collage-print w-36 shrink-0 !p-1 !pb-1.5 text-left"
                    aria-label={`Inspect ${asset.frameCode}`}
                  >
                    <ProgressiveBlurImage
                      asset={asset}
                      variant="rail"
                      aspectRatioOverride={0.78}
                      className="w-full rounded-[2px]"
                    />
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Stage B: Complete 100-frame Contact Sheet Mosaic (directly in flow — zero tab click needed) */}
      <div className="mx-auto mt-14 max-w-[1600px] px-2 sm:px-4">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] px-1 pt-5">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[var(--accent-amber)]">
            Contact Sheet // {filteredFrames.length} Frames
          </p>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { key: 'all', label: `All ${ALL_PORTFOLIO_FRAMES.length}` },
                { key: 'portrait', label: `Portrait ${PORTRAIT_FRAMES.length}` },
                { key: 'landscape', label: `Wide ${LANDSCAPE_FRAMES.length}` },
              ] as const
            ).map((item) => (
              <button
                key={item.key}
                type="button"
                onClick={() => setFilter(item.key)}
                className={`rounded-full border px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider transition-colors ${
                  filter === item.key
                    ? 'border-[var(--accent-amber)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                    : 'border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-2.5 lg:grid-cols-5 xl:grid-cols-6">
          {filteredFrames.map((asset) => (
            <button
              key={`sheet-${asset.slug}`}
              type="button"
              onClick={() => onSelectFrame(asset)}
              className="contact-sheet-tile collage-print group block w-full !p-1 !pb-2 text-left transition-transform duration-200 hover:scale-[1.02]"
              aria-label={`Open ${asset.frameCode}`}
            >
              <ProgressiveBlurImage
                asset={asset}
                variant="rail"
                aspectRatioOverride={asset.orientation === 'landscape' ? 1.42 : 0.76}
                className="w-full rounded-[2px]"
              />
              <span className="mt-1.5 block font-mono-tech text-[8px] tracking-[0.14em] text-[var(--ink-muted)] transition-colors group-hover:text-[var(--accent-amber)]">
                {asset.frameCode}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
