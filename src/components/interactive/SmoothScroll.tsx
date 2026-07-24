'use client';

import { useEffect, useRef } from 'react';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<{ destroy: () => void } | null>(null);

  useEffect(() => {
    let mounted = true;

    const initLenis = async () => {
      const Lenis = (await import('lenis')).default;
      if (!mounted) return;

      const lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.5,
      }) as unknown as { raf: (time: number) => void; destroy: () => void };

      lenisRef.current = lenis;

      function raf(time: number) {
        if (lenis && typeof lenis.raf === 'function') {
          lenis.raf(time);
        }
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);
    };

    initLenis();

    return () => {
      mounted = false;
      if (lenisRef.current && typeof lenisRef.current.destroy === 'function') {
        lenisRef.current.destroy();
      }
    };
  }, []);

  return <>{children}</>;
}
