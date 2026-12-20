import { useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ALL_PORTFOLIO_FRAMES } from '@/data/siteData';
import type { MediaAsset } from '@/types/site';
import { SmoothScrollProvider } from '@/motion/SmoothScrollProvider';
import { BlurTransitionSection } from '@/motion/BlurTransitionSection';
import { ThemeProvider } from '@/theme/ThemeProvider';
import { ExperienceChooserGate } from '@/components/gate/ExperienceChooserGate';
import { FloatingHeader } from '@/components/layout/FloatingHeader';
import { Footer } from '@/components/layout/Footer';
import { HeroCollageSection } from '@/components/sections/HeroCollageSection';
import { MetricsTicker } from '@/components/sections/MetricsTicker';
import { EditorialCollageSpread } from '@/components/sections/EditorialCollageSpread';
import { InfiniteGallerySection } from '@/components/sections/InfiniteGallerySection';
import { GalleryLightbox } from '@/components/sections/GalleryLightbox';
import { FilmProductionReel } from '@/components/sections/FilmProductionReel';
import { AboutCollageSection } from '@/components/sections/AboutCollageSection';
import { PresetsSpotlight } from '@/components/sections/PresetsSpotlight';
import { ContactCollageSection } from '@/components/sections/ContactCollageSection';

function PortfolioContent() {
  const [selectedFrame, setSelectedFrame] = useState<MediaAsset | null>(null);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="relative min-h-screen max-w-[100vw] overflow-x-clip bg-[var(--bg-void)] text-[var(--ink-primary)] transition-colors duration-300">
      <div className="film-grain-overlay" aria-hidden="true" />
      <ExperienceChooserGate />
      <FloatingHeader />

      <main>
        <HeroCollageSection onSelectFrame={setSelectedFrame} />

        <MetricsTicker onSelectFrame={setSelectedFrame} />

        <BlurTransitionSection ariaLabel="Zine photo collage spread">
          <EditorialCollageSpread onSelectFrame={setSelectedFrame} />
        </BlurTransitionSection>

        <BlurTransitionSection ariaLabel="Kinetic photo stream and 100-frame contact sheet">
          <InfiniteGallerySection onSelectFrame={setSelectedFrame} />
        </BlurTransitionSection>

        <FilmProductionReel onSelectFrame={setSelectedFrame} />

        <BlurTransitionSection ariaLabel="Lightroom color grade presets">
          <PresetsSpotlight />
        </BlurTransitionSection>

        <BlurTransitionSection ariaLabel="About Tim Chen collage and colophon">
          <AboutCollageSection onSelectFrame={setSelectedFrame} />
        </BlurTransitionSection>

        <BlurTransitionSection showBottomVeil={false} ariaLabel="Closing photo collage wall">
          <ContactCollageSection onSelectFrame={setSelectedFrame} />
        </BlurTransitionSection>
      </main>

      <Footer />

      <GalleryLightbox
        asset={selectedFrame}
        allFrames={ALL_PORTFOLIO_FRAMES}
        onClose={() => setSelectedFrame(null)}
        onSelectAsset={setSelectedFrame}
      />
    </div>
  );
}

export default function App() {
  return (
    <SmoothScrollProvider>
      <ThemeProvider>
        <PortfolioContent />
      </ThemeProvider>
    </SmoothScrollProvider>
  );
}
