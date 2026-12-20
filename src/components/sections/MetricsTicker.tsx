import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Pause, Play } from 'lucide-react';
import { MARQUEE_TOKENS, TICKER_THUMB_FRAMES } from '@/data/siteData';
import type { MediaAsset } from '@/types/site';
import { useSmoothScroll } from '@/motion/SmoothScrollProvider';

interface MetricsTickerProps {
  onSelectFrame: (asset: MediaAsset) => void;
}

export function MetricsTicker({ onSelectFrame }: MetricsTickerProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState<boolean>(false);
  const { directionRef, reducedMotion } = useSmoothScroll();

  useEffect(() => {
    if (reducedMotion || paused) return;
    const track = trackRef.current;
    const wrapper = wrapperRef.current;
    if (!track || !wrapper) return;

    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        xPercent: -50,
        duration: 30,
        ease: 'none',
        repeat: -1,
      });

      const syncDir = () => {
        tween.timeScale(directionRef.current >= 0 ? 1 : -1);
      };
      gsap.ticker.add(syncDir);

      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry) return;
          if (entry.isIntersecting) tween.play();
          else tween.pause();
        },
        { threshold: 0.05 }
      );
      observer.observe(wrapper);

      return () => {
        gsap.ticker.remove(syncDir);
        observer.disconnect();
      };
    }, wrapper);

    return () => ctx.revert();
  }, [directionRef, paused, reducedMotion]);

  const ribbonItems = MARQUEE_TOKENS.map((label, idx) => ({
    label,
    thumb: TICKER_THUMB_FRAMES[idx % TICKER_THUMB_FRAMES.length]!,
  }));

  return (
    <section
      ref={wrapperRef}
      aria-label="Film edge credentials ribbon"
      className="relative flex items-center border-b border-[var(--border-hairline)] bg-[var(--bg-alt)] py-2.5 transition-colors duration-300"
    >
      <div className="mask-rail-horizontal flex-1 overflow-hidden">
        <div ref={trackRef} className="flex w-max items-center gap-5 pr-5">
          {[...ribbonItems, ...ribbonItems].map((item, i) => (
            <div key={`${item.label}-${i}`} className="flex shrink-0 items-center gap-4">
              <button
                type="button"
                onClick={() => onSelectFrame(item.thumb)}
                className="block h-11 w-16 shrink-0 overflow-hidden rounded-[2px] border border-[var(--border-hairline)] transition-opacity hover:opacity-85"
                aria-label={`Inspect ${item.thumb.frameCode}`}
              >
                <img
                  src={item.thumb.railSrc}
                  alt={item.thumb.frameCode}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </button>
              <span className="font-mono-tech whitespace-nowrap text-xs uppercase tracking-[0.18em] text-[var(--ink-primary)]">
                {item.label}
              </span>
              <span className="text-[var(--accent-amber)]" aria-hidden="true">
                ✦
              </span>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Resume marquee ticker' : 'Pause marquee ticker'}
        aria-pressed={paused}
        className="mr-3 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)]"
      >
        {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
      </button>
    </section>
  );
}
