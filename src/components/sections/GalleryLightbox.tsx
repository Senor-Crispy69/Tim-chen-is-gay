import { useCallback, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { MediaAsset } from '@/types/site';
import { ProgressiveBlurImage } from '@/components/ui/ProgressiveBlurImage';
import { useSmoothScroll } from '@/motion/SmoothScrollProvider';

interface GalleryLightboxProps {
  asset: MediaAsset | null;
  allFrames: readonly MediaAsset[];
  onClose: () => void;
  onSelectAsset: (asset: MediaAsset) => void;
}

export function GalleryLightbox({
  asset,
  allFrames,
  onClose,
  onSelectAsset,
}: GalleryLightboxProps) {
  const { pauseScroll, resumeScroll } = useSmoothScroll();
  const touchStartX = useRef<number | null>(null);

  const isOpen = asset !== null;
  const currentIdx = asset ? allFrames.findIndex((f) => f.index === asset.index) : -1;

  const goPrev = useCallback(() => {
    if (!asset || allFrames.length === 0) return;
    const prevIdx = currentIdx <= 0 ? allFrames.length - 1 : currentIdx - 1;
    const prev = allFrames[prevIdx];
    if (prev) onSelectAsset(prev);
  }, [allFrames, asset, currentIdx, onSelectAsset]);

  const goNext = useCallback(() => {
    if (!asset || allFrames.length === 0) return;
    const nextIdx = currentIdx >= allFrames.length - 1 ? 0 : currentIdx + 1;
    const next = allFrames[nextIdx];
    if (next) onSelectAsset(next);
  }, [allFrames, asset, currentIdx, onSelectAsset]);

  useEffect(() => {
    if (!isOpen) return;
    pauseScroll();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = prevOverflow;
      resumeScroll();
    };
  }, [isOpen, pauseScroll, resumeScroll]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [goNext, goPrev, isOpen, onClose]);

  if (!asset) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Lightbox view of ${asset.frameCode}`}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#040406]/92 p-3 backdrop-blur-2xl sm:p-6"
      onClick={onClose}
      onTouchStart={(e) => {
        const touch = e.touches[0];
        if (touch) touchStartX.current = touch.clientX;
      }}
      onTouchEnd={(e) => {
        const start = touchStartX.current;
        const touch = e.changedTouches[0];
        if (start === null || !touch) return;
        const delta = touch.clientX - start;
        if (delta > 50) goPrev();
        if (delta < -50) goNext();
        touchStartX.current = null;
      }}
    >
      <div
        className="relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-[#f5f2eb]/14 bg-[#08080c] shadow-[0_32px_100px_rgba(0,0,0,0.92)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#f5f2eb]/10 px-4 py-2.5 sm:px-5">
          <div className="flex items-center gap-3 font-mono-tech text-[11px] tracking-[0.16em]">
            <span className="text-[#e8a838]">{asset.frameCode}</span>
            <span className="text-[#a1a6b3]">
              {currentIdx >= 0 ? `${currentIdx + 1} / ${allFrames.length}` : 'MASTER'}
            </span>
            <span className="hidden text-[#6e7380] sm:inline">
              {asset.width}×{asset.height}px • {asset.orientation.toUpperCase()}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#f5f2eb]/15 text-[#f5f2eb] transition-colors hover:border-[#e8a838]/60 hover:text-[#e8a838]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-[#040406] p-3 sm:p-5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous frame"
            className="absolute left-2 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#f5f2eb]/18 bg-[#0b0b10]/85 text-[#f5f2eb] backdrop-blur-md transition-colors hover:border-[#e8a838]/60 hover:text-[#e8a838] sm:left-4"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            className="relative flex max-h-[74vh] w-full items-center justify-center"
            key={asset.slug}
          >
            <ProgressiveBlurImage
              asset={asset}
              variant="full"
              priority
              className="max-h-[74vh] max-w-full rounded-[2px]"
              imgClassName="!object-contain"
              style={{
                maxHeight: '74vh',
                width: asset.orientation === 'landscape' ? '100%' : 'auto',
                height: asset.orientation === 'portrait' ? '74vh' : 'auto',
              }}
            />
          </div>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next frame"
            className="absolute right-2 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#f5f2eb]/18 bg-[#0b0b10]/85 text-[#f5f2eb] backdrop-blur-md transition-colors hover:border-[#e8a838]/60 hover:text-[#e8a838] sm:right-4"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center justify-between border-t border-[#f5f2eb]/10 px-4 py-2 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8e93a2] sm:px-5">
          <span>← / → navigate • swipe • Esc</span>
          <span>tcflickz // master 1800w</span>
        </div>
      </div>
    </div>
  );
}
