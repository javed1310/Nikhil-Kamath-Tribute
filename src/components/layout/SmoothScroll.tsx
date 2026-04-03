'use client';

import { useEffect, useRef } from 'react';

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<any>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let animationId: number;

    const initLenis = async () => {
      const Lenis = (await import('lenis')).default;
      
      const lenis = new Lenis({
        duration: 1.8, // Slower, more elegant cinematic scroll
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 2,
      });
      
      lenisRef.current = lenis;

      // Integrate with GSAP ScrollTrigger
      try {
        const gsapModule = await import('gsap');
        const scrollTriggerModule = await import('gsap/ScrollTrigger');
        const gsap = gsapModule.default || gsapModule;
        const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
        
        gsap.registerPlugin(ScrollTrigger);
        
        // Globally slow down all GSAP animations for a cinematic feel
        gsap.defaults({
          duration: 1.5,
          ease: 'power3.out',
        });
        
        lenis.on('scroll', () => {
          ScrollTrigger.update();
        });
      } catch (e) {
        console.warn('GSAP ScrollTrigger not available:', e);
      }

      function raf(time: number) {
        lenis.raf(time);
        animationId = requestAnimationFrame(raf);
      }

      animationId = requestAnimationFrame(raf);
    };

    initLenis();

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      if (lenisRef.current) {
        lenisRef.current.destroy();
      }
    };
  }, []);

  return <>{children}</>;
}
