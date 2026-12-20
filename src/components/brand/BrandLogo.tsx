import { BRAND_DATA } from '@/data/siteData';

type BrandLogoVariant = 'nav' | 'hero' | 'seal' | 'watermark' | 'footer';

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BrandLogoVariant, string> = {
  nav: 'h-8 w-auto',
  hero: 'h-24 w-auto sm:h-28 md:h-32',
  seal: 'h-12 w-auto',
  footer: 'h-14 w-auto',
  watermark: 'h-64 w-auto opacity-[0.045] select-none pointer-events-none',
};

export function BrandLogo({ variant = 'nav', className = '' }: BrandLogoProps) {
  const img = (
    <picture>
      <source srcSet={BRAND_DATA.logoWebp} type="image/webp" />
      <img
        src={BRAND_DATA.logoPng}
        alt="tcflickz TC monogram logo"
        width={470}
        height={531}
        decoding="async"
        className={`${VARIANT_CLASSES[variant]} object-contain ${className}`}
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
      <div className="inline-flex h-20 w-20 -rotate-6 items-center justify-center rounded-full border border-[#f5f2eb]/25 bg-[#050505]/90 p-3 shadow-2xl">
        {img}
      </div>
    );
  }

  return img;
}
