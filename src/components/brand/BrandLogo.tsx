import { BRAND_DATA } from '@/data/siteData';
import { useTheme } from '@/theme/ThemeProvider';

type BrandLogoVariant = 'nav' | 'hero' | 'seal' | 'watermark' | 'footer';
type BrandLogoTone = 'auto' | 'light-on-dark' | 'dark-on-light';

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  tone?: BrandLogoTone;
  className?: string;
}

const VARIANT_CLASSES: Record<BrandLogoVariant, string> = {
  nav: 'h-8 w-auto',
  hero: 'h-24 w-auto sm:h-28 md:h-32',
  seal: 'h-12 w-auto',
  footer: 'h-14 w-auto',
  watermark: 'h-64 w-auto opacity-[0.045] select-none pointer-events-none',
};

export function BrandLogo({
  variant = 'nav',
  tone = 'auto',
  className = '',
}: BrandLogoProps) {
  const { theme } = useTheme();
  const useDarkInk =
    tone === 'dark-on-light' || (tone !== 'light-on-dark' && theme === 'light');

  const inkFilterClass = useDarkInk
    ? variant === 'watermark'
      ? 'brightness-0 opacity-[0.055]'
      : 'brightness-0 opacity-90'
    : '';

  const img = (
    <picture>
      <source srcSet={BRAND_DATA.logoWebp} type="image/webp" />
      <img
        src={BRAND_DATA.logoPng}
        alt="tcflickz TC monogram logo"
        width={470}
        height={531}
        decoding="async"
        className={`${VARIANT_CLASSES[variant]} object-contain transition-[filter,opacity] duration-300 ${inkFilterClass} ${className}`}
      />
    </picture>
  );

  if (variant === 'hero') {
    return (
      <div className="tc-hero-aura inline-flex items-center justify-center rounded-full p-3">
        {img}
      </div>
    );
  }

  if (variant === 'seal') {
    return (
      <div className="inline-flex h-20 w-20 -rotate-6 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-paper)]/92 p-3 shadow-xl transition-colors duration-300">
        {img}
      </div>
    );
  }

  return img;
}
