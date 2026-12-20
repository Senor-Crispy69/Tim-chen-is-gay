import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FEATURED_SPREAD_FRAMES } from '@/data/siteData';
import type { MediaAsset } from '@/types/site';
import { ProgressiveBlurImage } from '@/components/ui/ProgressiveBlurImage';
import { useSmoothScroll } from '@/motion/SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger);

interface EditorialCollageSpreadProps {
  onSelectFrame: (asset: MediaAsset) => void;
}

const SPREAD_STYLES = [
  { rot: -3.2, dy: -42, ratio: 0.72, offset: 'lg:-mt-2' },
  { rot: 2.5, dy: 28, ratio: 0.88, offset: 'lg:mt-8' },
  { rot: -2.1, dy: -52, ratio: 0.7, offset: 'lg:-mt-6' },
  { rot: 3.4, dy: 34, ratio: 1.05, offset: 'lg:mt-4' },
  { rot: 2.8, dy: -32, ratio: 0.78, offset: 'lg:-mt-10' },
  { rot: -3.5, dy: 40, ratio: 0.68, offset: 'lg:mt-2' },
  { rot: -1.8, dy: -46, ratio: 0.92, offset: 'lg:-mt-8' },
  { rot: 2.6, dy: 30, ratio: 0.74, offset: 'lg:mt-6' },
] as const;

export function EditorialCollageSpread({ onSelectFrame }: EditorialCollageSpreadProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const container = containerRef.current;
    if (!container || reducedMotion) return;

    const ctx = gsap.context(() => {
      const items = container.querySelectorAll<HTMLElement>('[data-spread-card]');
      items.forEach((item) => {
        const dy = Number(item.dataset.dy ?? 0);
        const startRot = Number(item.dataset.rot ?? 0);
        gsap.fromTo(
          item,
          { y: -dy * 0.4, rotation: startRot },
          {
            y: dy * 0.4,
            rotation: startRot * 0.2,
            ease: 'none',
            scrollTrigger: {
              trigger: item,
              start: 'top 96%',
              end: 'bottom 8%',
              scrub: 0.6,
              onToggle: (self) => {
                item.style.willChange = self.isActive ? 'transform' : 'auto';
              },
            },
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div id="collage" className="contact-sheet-grid relative bg-[var(--bg-alt)] py-12 transition-colors duration-300 sm:py-16">
      <div className="mx-auto max-w-[1560px] px-3 sm:px-5">
        <div className="mb-8 flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[var(--ink-muted)]">
          <span className="text-[var(--accent-amber)]">01 // Zine Collage — {FEATURED_SPREAD_FRAMES.length} Prints</span>
          <span>Sports • Street • Portrait • Cinema</span>
        </div>

        <div
          ref={containerRef}
          className="grid grid-cols-2 items-start gap-2.5 sm:grid-cols-4 sm:gap-3.5 lg:gap-4"
        >
          {FEATURED_SPREAD_FRAMES.map((asset, idx) => {
            const st = SPREAD_STYLES[idx % SPREAD_STYLES.length]!;
            return (
              <div
                key={asset.slug}
                data-spread-card
                data-dy={st.dy}
                data-rot={st.rot}
                className={`relative z-10 hover:z-30 ${st.offset}`}
                style={{
                  transform: reducedMotion ? undefined : `rotate(${st.rot}deg)`,
                }}
              >
                <button
                  type="button"
                  onClick={() => onSelectFrame(asset)}
                  className="collage-print block w-full !p-1 !pb-2.5 text-left transition-transform duration-300 hover:scale-[1.03]"
                  aria-label={`Open ${asset.frameCode} zine print`}
                >
                  {idx % 3 === 0 && (
                    <span
                      className="masking-tape left-1/2 -top-2 w-12 -translate-x-1/2 rotate-2"
                      aria-hidden="true"
                    />
                  )}
                  <ProgressiveBlurImage
                    asset={asset}
                    variant="rail"
                    aspectRatioOverride={st.ratio}
                    className="w-full rounded-[2px]"
                  />
                  <span className="mt-1.5 block font-mono-tech text-[8px] tracking-[0.14em] text-[var(--ink-muted)]">
                    {asset.frameCode}
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
