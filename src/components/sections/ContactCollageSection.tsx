import { BRAND_DATA, CLOSING_COLLAGE_FRAMES } from '@/data/siteData';
import type { MediaAsset } from '@/types/site';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { SocialPill } from '@/components/brand/SocialHandles';
import { ProgressiveBlurImage } from '@/components/ui/ProgressiveBlurImage';

interface ContactCollageSectionProps {
  onSelectFrame: (asset: MediaAsset) => void;
}

export function ContactCollageSection({ onSelectFrame }: ContactCollageSectionProps) {
  return (
    <div id="contact" className="relative overflow-x-clip bg-[#050507] py-16 sm:py-24">
      {/* Dense 9-photo background collage wall (uniform aspect ratio — zero dark letterbox bars) */}
      <div className="mx-auto grid max-w-[1600px] grid-cols-3 gap-2 px-2 opacity-62 sm:gap-3 sm:px-4">
        {CLOSING_COLLAGE_FRAMES.map((asset, idx) => (
          <button
            key={`close-${asset.slug}`}
            type="button"
            onClick={() => onSelectFrame(asset)}
            className={`collage-print block w-full !p-1 !pb-2 text-left transition-transform duration-300 hover:z-20 hover:scale-[1.03] ${
              idx % 3 === 0 ? '-rotate-1' : idx % 3 === 2 ? 'rotate-1' : 'rotate-0'
            }`}
            aria-label={`Inspect ${asset.frameCode}`}
          >
            <ProgressiveBlurImage
              asset={asset}
              variant="rail"
              aspectRatioOverride={1.12}
              className="w-full rounded-[2px]"
            />
          </button>
        ))}
      </div>

      {/* Unboxed floating sign-off overlay */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-4">
        <div
          className="pointer-events-auto flex max-w-xl flex-col items-center text-center"
          style={{
            background:
              'radial-gradient(circle, rgba(5,5,5,0.92) 0%, rgba(5,5,5,0.72) 55%, rgba(5,5,5,0) 100%)',
            padding: '2.5rem 3rem',
          }}
        >
          <BrandLogo variant="hero" className="mb-2" />
          <h2 className="font-serif-editorial text-4xl italic leading-[1.06] text-[#f5f2eb] sm:text-5xl">
            {BRAND_DATA.contactHeadline}
          </h2>
          <p className="mt-3 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#d2d5df]">
            DM for shoots &amp; presets — Greater Philadelphia
          </p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <SocialPill platform="instagram" />
            <SocialPill platform="tiktok" />
          </div>
        </div>
      </div>
    </div>
  );
}
