import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '../brand/BrandLogo';
import { SocialPill } from '../brand/SocialHandles';
import { useSmoothScroll } from '@/motion/SmoothScrollProvider';

const NAV_ITEMS = [
  { label: 'Zine', href: '#collage' },
  { label: 'Stream', href: '#gallery' },
  { label: 'Cinema', href: '#films' },
  { label: 'Color', href: '#presets' },
  { label: 'Tim', href: '#about' },
] as const;

export function FloatingHeader() {
  const { scrollToTarget } = useSmoothScroll();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (href: string) => {
    setMobileOpen(false);
    scrollToTarget(href);
  };

  return (
    <header className="fixed top-3 left-0 right-0 z-50 px-3 sm:top-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-5xl items-center justify-between gap-3 rounded-full border border-[#f5f2eb]/12 bg-[#07070a]/78 px-3 py-1.5 shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:px-4"
      >
        <button
          type="button"
          onClick={() => handleNav('#top')}
          className="flex items-center gap-2 rounded-full pr-2 text-left transition-opacity hover:opacity-85"
          aria-label="Scroll to top — tcflickz"
        >
          <BrandLogo variant="nav" />
          <span className="font-display text-sm font-bold tracking-wider text-[#f5f2eb]">
            tcflickz
          </span>
        </button>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => handleNav(item.href)}
              className="rounded-full px-3 py-1.5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#c7cbd6] transition-colors hover:bg-[#f5f2eb]/8 hover:text-[#f5f2eb]"
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <div className="hidden items-center gap-1.5 md:flex">
            <SocialPill platform="instagram" compact />
            <SocialPill platform="tiktok" compact />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#f5f2eb]/15 text-[#f5f2eb] lg:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-5xl rounded-2xl border border-[#f5f2eb]/12 bg-[#0a0a0f]/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="flex flex-wrap gap-1.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.href}
                type="button"
                onClick={() => handleNav(item.href)}
                className="rounded-full px-3.5 py-2 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#f5f2eb] hover:bg-[#f5f2eb]/8"
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2 border-t border-[#f5f2eb]/10 pt-2.5">
            <SocialPill platform="instagram" compact />
            <SocialPill platform="tiktok" compact />
          </div>
        </div>
      )}
    </header>
  );
}
