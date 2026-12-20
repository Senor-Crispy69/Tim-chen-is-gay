import { useState, useCallback, type CSSProperties } from 'react';
import type { MediaAsset } from '@/types/site';

interface ProgressiveBlurImageProps {
  asset: MediaAsset;
  variant?: 'rail' | 'full';
  alt?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  aspectRatioOverride?: number;
  style?: CSSProperties;
  filterStyle?: string;
}

/**
 * Dual-layer blurred-to-sharp reveal image.
 * Layer 1 holds a pre-blurred 36w base64 WebP generated at build time by sharp.
 * Layer 2 cross-fades solely opacity + transform: scale3d on the compositor.
 */
export function ProgressiveBlurImage({
  asset,
  variant = 'rail',
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  aspectRatioOverride,
  style,
  filterStyle,
}: ProgressiveBlurImageProps) {
  const [loaded, setLoaded] = useState<boolean>(false);
  const src = variant === 'full' ? asset.fullSrc : asset.railSrc;
  const resolvedAlt =
    alt ?? `tcflickz photography frame ${asset.frameCode} (${asset.orientation})`;
  const ratio = aspectRatioOverride ?? asset.aspectRatio;

  const handleLoad = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <div
      className={`relative overflow-hidden bg-[var(--bg-elevated)] ${className}`}
      style={{ aspectRatio: String(ratio), ...style }}
    >
      {/* Pre-blurred LQIP layer */}
      <img
        src={asset.blurDataUrl}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        style={{
          transform: 'scale3d(1.08, 1.08, 1)',
          opacity: loaded ? 0 : 1,
          transition: 'opacity 420ms cubic-bezier(0.22, 1, 0.36, 1)',
          filter: filterStyle,
        }}
      />
      {/* Crisp optimized WebP layer */}
      <img
        src={src}
        alt={resolvedAlt}
        width={asset.width}
        height={asset.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={handleLoad}
        className={`relative z-10 h-full w-full object-cover ${imgClassName}`}
        style={{
          opacity: loaded ? 1 : 0,
          transform: loaded ? 'scale3d(1, 1, 1)' : 'scale3d(1.035, 1.035, 1)',
          transition:
            'opacity 460ms cubic-bezier(0.22, 1, 0.36, 1), transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
          filter: filterStyle,
        }}
      />
    </div>
  );
}
