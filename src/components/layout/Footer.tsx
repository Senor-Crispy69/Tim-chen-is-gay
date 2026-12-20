import { ArrowUp, Contrast } from 'lucide-react';
import { BRAND_DATA, SOCIAL_LINKS } from '@/data/siteData';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { SocialPill } from '@/components/brand/SocialHandles';
import { useSmoothScroll } from '@/motion/SmoothScrollProvider';
import { useTheme } from '@/theme/ThemeProvider';

export function Footer() {
  const { scrollToTarget } = useSmoothScroll();
  const { reopenGate } = useTheme();

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-alt)] py-12 transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <BrandLogo variant="footer" />
            <div>
              <p className="font-display text-xl font-bold tracking-wide text-[var(--ink-primary)]">
                {BRAND_DATA.name}
              </p>
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                {BRAND_DATA.owner} • Delco / King of Prussia, PA
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <SocialPill platform="instagram" />
            <SocialPill platform="tiktok" />
            <button
              type="button"
              onClick={reopenGate}
              aria-label="Reopen Dark and Light experience chooser"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-paper)]/85 px-3.5 py-2 font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)]"
            >
              <Contrast className="h-3.5 w-3.5" />
              <span>Split View</span>
            </button>
            <button
              type="button"
              onClick={() => scrollToTarget('#top')}
              aria-label="Scroll back to top"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)]"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-6 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-muted)]">
          <span>{BRAND_DATA.copyright} — Sports Photography, Cinematography &amp; Presets</span>
          <a
            href={SOCIAL_LINKS.portfolioPixieset}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--accent-amber)]"
          >
            Legacy Archive (Pixieset)
          </a>
        </div>
      </div>
    </footer>
  );
}
