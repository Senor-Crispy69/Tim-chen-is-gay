import { ABOUT_COLLAGE_FRAMES, BRAND_DATA, EXPERIENCE_LIST } from '@/data/siteData';
import type { MediaAsset } from '@/types/site';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { ProgressiveBlurImage } from '@/components/ui/ProgressiveBlurImage';

interface AboutCollageSectionProps {
  onSelectFrame: (asset: MediaAsset) => void;
}

const COLLAGE_TILES = [
  { col: 'col-span-7', ratio: 1.75, rot: '-rotate-1', tape: true },
  { col: 'col-span-5', ratio: 0.78, rot: 'rotate-2', tape: false },
  { col: 'col-span-4', ratio: 1.33, rot: '-rotate-3', tape: false },
  { col: 'col-span-4', ratio: 0.76, rot: 'rotate-1', tape: true },
  { col: 'col-span-4', ratio: 0.76, rot: '-rotate-2', tape: false },
  { col: 'col-span-6', ratio: 0.85, rot: 'rotate-1', tape: false },
  { col: 'col-span-6', ratio: 0.85, rot: '-rotate-1', tape: true },
] as const;

export function AboutCollageSection({ onSelectFrame }: AboutCollageSectionProps) {
  return (
    <div id="about" className="relative overflow-x-clip bg-[var(--bg-void)] py-16 transition-colors duration-300 sm:py-24">
      <BrandLogo
        variant="watermark"
        className="absolute -right-14 top-16 hidden lg:block"
      />

      <div className="mx-auto max-w-[1560px] px-3 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left 7-photo overlapping sideline & behind-the-scenes collage */}
          <div className="relative lg:col-span-8">
            <div className="grid grid-cols-12 items-center gap-2.5 sm:gap-3.5">
              {ABOUT_COLLAGE_FRAMES.map((asset, idx) => {
                const tile = COLLAGE_TILES[idx] ?? COLLAGE_TILES[0];
                return (
                  <div key={asset.slug} className={`${tile.col} relative z-10 hover:z-30`}>
                    <button
                      type="button"
                      onClick={() => onSelectFrame(asset)}
                      className={`collage-print block w-full !p-1 !pb-2 text-left transition-transform duration-300 hover:scale-[1.03] ${tile.rot}`}
                      aria-label={`Inspect ${asset.frameCode}`}
                    >
                      {tile.tape && (
                        <span
                          className="masking-tape left-1/2 -top-2 w-12 -translate-x-1/2 rotate-2"
                          aria-hidden="true"
                        />
                      )}
                      <ProgressiveBlurImage
                        asset={asset}
                        variant="rail"
                        aspectRatioOverride={tile.ratio}
                        className="w-full rounded-[2px]"
                      />
                      <span className="mt-1 block font-mono-tech text-[8px] tracking-[0.12em] text-[var(--ink-muted)]">
                        {asset.frameCode}
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="pointer-events-none absolute -bottom-4 left-4 z-30">
              <BrandLogo variant="seal" />
            </div>
          </div>

          {/* Right unboxed hairline-divided colophon */}
          <div className="lg:col-span-4 lg:pl-4">
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[var(--accent-amber)]">
              05 // Colophon
            </p>
            <h2 className="font-display mt-2 text-4xl font-bold tracking-[-0.02em] text-[var(--ink-primary)] sm:text-5xl">
              {BRAND_DATA.owner}
            </h2>
            <p className="font-serif-editorial mt-1 text-xl italic text-[var(--ink-muted)]">
              {BRAND_DATA.school} • Delco / King of Prussia, PA
            </p>

            <ul className="mt-8 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
              {EXPERIENCE_LIST.map((entry) => (
                <li
                  key={`${entry.role}-${entry.organization}`}
                  className="flex flex-col gap-0.5 py-3.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-[var(--ink-primary)]">{entry.role}</span>
                    <span className="shrink-0 font-mono-tech text-[9px] text-[var(--accent-amber)]">
                      {entry.period}
                    </span>
                  </div>
                  <span className="font-mono-tech text-[10px] text-[var(--ink-muted)]">
                    {entry.organization}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
