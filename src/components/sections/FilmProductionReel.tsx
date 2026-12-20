import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award } from 'lucide-react';
import { FILM_PROJECTS, getAssetByIndex } from '@/data/siteData';
import type { MediaAsset } from '@/types/site';
import { ProgressiveBlurImage } from '@/components/ui/ProgressiveBlurImage';
import { useSmoothScroll } from '@/motion/SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger);

interface FilmProductionReelProps {
  onSelectFrame: (asset: MediaAsset) => void;
}

export function FilmProductionReel({ onSelectFrame }: FilmProductionReelProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (reducedMotion) return;
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const getDistance = () => Math.max(0, track.scrollWidth - container.clientWidth + 64);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: () => `+=${Math.max(900, getDistance())}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
          onToggle: (self) => {
            track.style.willChange = self.isActive ? 'transform' : 'auto';
          },
        },
      });

      return () => tween.kill();
    });

    return () => mm.revert();
  }, [reducedMotion]);

  return (
    <div
      id="films"
      ref={containerRef}
      className="contact-sheet-grid relative bg-[var(--bg-alt)] py-16 transition-colors duration-300 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:overflow-hidden lg:py-12"
    >
      <div className="mx-auto mb-8 flex w-full max-w-[1560px] flex-wrap items-center justify-between gap-2 px-3 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[var(--ink-muted)] sm:px-5">
        <span className="text-[var(--accent-amber)]">03 // Film Stills &amp; Documentaries</span>
        <span>4 Productions • Temporary Stills (Placeholder Pairings)</span>
      </div>

      {/* Box-free 3-photo overlapping cinema-still clusters */}
      <div
        ref={trackRef}
        className="mx-auto grid w-full max-w-[1560px] gap-12 px-3 sm:px-5 lg:mx-0 lg:flex lg:w-max lg:max-w-none lg:gap-16 lg:px-[max(2rem,calc((100vw-88rem)/2))]"
      >
        {FILM_PROJECTS.map((film, idx) => {
          const cover = getAssetByIndex(film.coverIndex);
          const secondary = getAssetByIndex(film.secondaryIndex);
          const tertiary = getAssetByIndex(film.tertiaryIndex);

          return (
            <figure
              key={film.id}
              className="relative flex w-full flex-col lg:w-[600px] lg:shrink-0"
            >
              <div className="relative pb-10 pt-4">
                {/* Primary wide A-cam plate */}
                <button
                  type="button"
                  onClick={() => onSelectFrame(cover)}
                  className={`collage-print relative z-10 block w-[86%] !p-1.5 !pb-3 text-left transition-transform duration-300 hover:z-30 hover:scale-[1.02] ${
                    idx % 2 === 0 ? '-rotate-1' : 'rotate-1'
                  }`}
                  aria-label={`Inspect A-cam still from ${film.title}`}
                >
                  <span
                    className="masking-tape left-10 -top-2 w-14 -rotate-2"
                    aria-hidden="true"
                  />
                  <ProgressiveBlurImage
                    asset={cover}
                    variant="rail"
                    aspectRatioOverride={1.55}
                    className="w-full rounded-[2px]"
                  />
                </button>

                {/* Overlapping bottom-left secondary still */}
                <button
                  type="button"
                  onClick={() => onSelectFrame(secondary)}
                  className="collage-print absolute bottom-0 left-3 z-20 w-[34%] -rotate-3 !p-1 !pb-2 text-left transition-transform duration-300 hover:z-30 hover:scale-[1.05]"
                  aria-label={`Inspect B-roll still from ${film.title}`}
                >
                  <ProgressiveBlurImage
                    asset={secondary}
                    variant="rail"
                    aspectRatioOverride={0.82}
                    className="w-full rounded-[2px]"
                  />
                </button>

                {/* Overlapping top-right tertiary still */}
                <button
                  type="button"
                  onClick={() => onSelectFrame(tertiary)}
                  className="collage-print absolute right-0 top-12 z-20 w-[34%] rotate-4 !p-1 !pb-2 text-left transition-transform duration-300 hover:z-30 hover:scale-[1.05]"
                  aria-label={`Inspect third still from ${film.title}`}
                >
                  <span
                    className="masking-tape right-3 -top-2 w-10 rotate-3"
                    aria-hidden="true"
                  />
                  <ProgressiveBlurImage
                    asset={tertiary}
                    variant="rail"
                    aspectRatioOverride={0.78}
                    className="w-full rounded-[2px]"
                  />
                </button>

                {film.award && (
                  <div className="absolute right-2 top-0 z-30 inline-flex rotate-2 items-center gap-1.5 rounded-full border border-[var(--accent-amber)] bg-[var(--bg-paper)]/95 px-3 py-1 font-mono-tech text-[10px] font-semibold uppercase tracking-wider text-[var(--accent-amber)] shadow-md">
                    <Award className="h-3 w-3" />
                    <span>{film.award}</span>
                  </div>
                )}
              </div>

              <figcaption className="mt-2 border-t border-[var(--border-hairline)] pt-3">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--accent-amber)]">
                  {film.sceneCode} • {film.event}
                </p>
                <h3 className="font-serif-editorial mt-1 text-2xl italic text-[var(--ink-primary)] sm:text-3xl">
                  “{film.title}”
                </h3>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </div>
  );
}
