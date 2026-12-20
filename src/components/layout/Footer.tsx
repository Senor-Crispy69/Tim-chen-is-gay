import { ArrowUp } from 'lucide-react';
import { BRAND_DATA, SOCIAL_LINKS } from '@/data/siteData';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { SocialPill } from '@/components/brand/SocialHandles';
import { useSmoothScroll } from '@/motion/SmoothScrollProvider';

export function Footer() {
  const { scrollToTarget } = useSmoothScroll();

  return (
    <footer className="border-t border-[#f5f2eb]/10 bg-[#040406] py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <BrandLogo variant="footer" />
            <div>
              <p className="font-display text-xl font-bold tracking-wide text-[#f5f2eb]">
                {BRAND_DATA.name}
              </p>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#a1a6b3]">
                {BRAND_DATA.owner} • Delco / King of Prussia, PA
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <SocialPill platform="instagram" />
            <SocialPill platform="tiktok" />
            <button
              type="button"
              onClick={() => scrollToTarget('#top')}
              aria-label="Scroll back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#f5f2eb]/15 text-[#c4c8d4] transition-colors hover:border-[#e8a838]/60 hover:text-[#e8a838]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#f5f2eb]/8 pt-6 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#848999]">
          <span>{BRAND_DATA.copyright} — Sports Photography, Cinematography &amp; Presets</span>
          <a
            href={SOCIAL_LINKS.portfolioPixieset}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#e8a838]"
          >
            Legacy Archive (Pixieset)
          </a>
        </div>
      </div>
    </footer>
  );
}
