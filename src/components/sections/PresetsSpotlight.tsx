import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { getAssetByIndex, PRESET_SAMPLES } from '@/data/siteData';
import { SocialPill } from '@/components/brand/SocialHandles';

export function PresetsSpotlight() {
  const [selectedId, setSelectedId] = useState<string>(PRESET_SAMPLES[0]?.id ?? 'stadium-tungsten');
  const [splitPct, setSplitPct] = useState<number>(52);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef<boolean>(false);

  const activeSample = PRESET_SAMPLES.find((s) => s.id === selectedId) ?? PRESET_SAMPLES[0];
  const sampleAsset = getAssetByIndex(activeSample?.frameIndex ?? 17);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(4, Math.min(96, raw)));
  }, []);

  if (!activeSample) return null;

  return (
    <div id="presets" className="contact-sheet-grid relative bg-[var(--bg-alt)] py-14 transition-colors duration-300 sm:py-20">
      <div className="mx-auto max-w-[1500px] px-3 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[var(--accent-amber)]">
            04 // Lightroom Color Grade • $10k+ Presets
          </p>
          <div className="flex items-center gap-2">
            <SocialPill platform="tiktok" compact />
            <SocialPill platform="instagram" compact />
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
          {/* Interactive compositor-only RAW / Graded split frame */}
          <div className="lg:col-span-7">
            <div className="collage-print !p-1.5 !pb-3">
              <div
                ref={frameRef}
                role="slider"
                tabIndex={0}
                aria-label="Before and after Lightroom preset comparison slider"
                aria-valuemin={4}
                aria-valuemax={96}
                aria-valuenow={Math.round(splitPct)}
                onPointerDown={(e) => {
                  draggingRef.current = true;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  updateFromClientX(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (!draggingRef.current) return;
                  updateFromClientX(e.clientX);
                }}
                onPointerUp={() => {
                  draggingRef.current = false;
                }}
                onPointerCancel={() => {
                  draggingRef.current = false;
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft') setSplitPct((p) => Math.max(4, p - 4));
                  if (e.key === 'ArrowRight') setSplitPct((p) => Math.min(96, p + 4));
                }}
                className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-[2px] bg-[var(--bg-elevated)] touch-none"
              >
                <img
                  src={sampleAsset.fullSrc}
                  alt={`${activeSample.name} graded preview`}
                  draggable={false}
                  className="pointer-events-none h-full w-full object-cover"
                  style={{ filter: activeSample.gradedFilter }}
                />

                <div
                  className="pointer-events-none absolute inset-0"
                  style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
                >
                  <img
                    src={sampleAsset.fullSrc}
                    alt={`${activeSample.name} ungraded preview`}
                    draggable={false}
                    className="h-full w-full object-cover"
                    style={{ filter: activeSample.rawFilter }}
                  />
                </div>

                <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#050507]/75 px-2.5 py-1 font-mono-tech text-[9px] uppercase tracking-wider text-[#d2d5df] backdrop-blur-md">
                  Raw
                </span>
                <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-[#e8a838]/90 px-2.5 py-1 font-mono-tech text-[9px] font-semibold uppercase tracking-wider text-[#050505]">
                  {activeSample.name}
                </span>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{ transform: `translate3d(${splitPct}%, 0, 0)` }}
                >
                  <div className="absolute inset-y-0 left-0 w-0.5 -translate-x-1/2 bg-[#f5f2eb] shadow-[0_0_18px_rgba(232,168,56,0.75)]">
                    <div className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#f5f2eb] bg-[#0a0a0f]/90 text-[#e8a838] shadow-2xl">
                      <MoveHorizontal className="h-4 w-4" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between px-0.5 font-mono-tech text-[9px] tracking-[0.14em] text-[var(--ink-muted)]">
                <span>{sampleAsset.frameCode} // {activeSample.name.toUpperCase()}</span>
                <span className="text-[var(--accent-amber)]">DRAG ↔</span>
              </div>
            </div>
          </div>

          {/* Dense 2×3 collage grid of 6 clickable photo swatches */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3 lg:col-span-5 lg:grid-cols-2">
            {PRESET_SAMPLES.map((sample, idx) => {
              const asset = getAssetByIndex(sample.frameIndex);
              const active = sample.id === activeSample.id;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => setSelectedId(sample.id)}
                  className={`collage-print !p-1 !pb-2 text-left transition-transform duration-200 hover:z-20 hover:scale-[1.03] ${
                    active ? 'ring-2 ring-[var(--accent-amber)]' : 'opacity-82 hover:opacity-100'
                  } ${idx % 2 === 0 ? '-rotate-1' : 'rotate-1'}`}
                  aria-label={`Preview ${sample.name} preset`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-[var(--bg-elevated)]">
                    <img
                      src={asset.railSrc}
                      alt={sample.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover"
                      style={{ filter: sample.gradedFilter }}
                    />
                  </div>
                  <span
                    className={`mt-1.5 block truncate font-mono-tech text-[8px] uppercase tracking-[0.12em] ${
                      active ? 'text-[var(--accent-amber)]' : 'text-[var(--ink-muted)]'
                    }`}
                  >
                    {sample.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
