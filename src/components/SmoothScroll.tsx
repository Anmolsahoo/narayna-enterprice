import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import type Lenis from 'lenis';

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

export const SmoothScroll: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    // Use native hardware-accelerated scrolling on touch/mobile & reduced-motion devices
    // so 4G mobile phones experience zero JS scroll-loop overhead or lag.
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) {
      return;
    }

    let lenisInstance: Lenis | undefined;
    let rafId = 0;
    let cancelled = false;

    import('lenis').then(({ default: LenisClass }) => {
      if (cancelled) return;
      lenisInstance = new LenisClass({
        lerp: 0.11,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        syncTouch: false,
        orientation: 'vertical',
        gestureOrientation: 'vertical',
      });

      window.__lenis = lenisInstance;

      const raf = (time: number) => {
        lenisInstance?.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);
    });

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
      lenisInstance?.destroy();
      delete window.__lenis;
    };
  }, []);

  useEffect(() => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [location.pathname]);

  return null;
};
