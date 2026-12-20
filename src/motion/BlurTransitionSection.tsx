import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSmoothScroll } from './SmoothScrollProvider';

gsap.registerPlugin(ScrollTrigger);

interface BlurTransitionSectionProps {
  id?: string;
  className?: string;
  children: ReactNode;
  showTopVeil?: boolean;
  showBottomVeil?: boolean;
  ariaLabel?: string;
}

/**
 * Provides optical blurred section transitions strictly on the GPU compositor.
 * Backdrop-filter blur radius remains constant; ScrollTrigger scrubs only
 * opacity and translate3d/scale3d to avoid per-frame blur repaint stalls.
 */
export function BlurTransitionSection({
  id,
  className = '',
  children,
  showTopVeil = true,
  showBottomVeil = true,
  ariaLabel,
}: BlurTransitionSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const topVeilRef = useRef<HTMLDivElement | null>(null);
  const bottomVeilRef = useRef<HTMLDivElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        content,
        { opacity: 0.72, y: 26 },
        {
          opacity: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 92%',
            end: 'top 38%',
            scrub: 0.5,
            onToggle: (self) => {
              content.style.willChange = self.isActive ? 'transform, opacity' : 'auto';
            },
          },
        }
      );

      if (topVeilRef.current) {
        const veil = topVeilRef.current;
        gsap.fromTo(
          veil,
          { opacity: 0.92 },
          {
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top 90%',
              end: 'top 25%',
              scrub: 0.4,
            },
          }
        );
      }

      if (bottomVeilRef.current) {
        const veil = bottomVeilRef.current;
        gsap.fromTo(
          veil,
          { opacity: 0 },
          {
            opacity: 0.88,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'bottom 78%',
              end: 'bottom 8%',
              scrub: 0.4,
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id={id}
      ref={sectionRef}
      aria-label={ariaLabel}
      className={`relative overflow-x-clip ${className}`}
    >
      {showTopVeil && <div ref={topVeilRef} className="blur-veil-top" aria-hidden="true" />}
      <div ref={contentRef} className="relative z-10">
        {children}
      </div>
      {showBottomVeil && (
        <div ref={bottomVeilRef} className="blur-veil-bottom" aria-hidden="true" />
      )}
    </section>
  );
}
