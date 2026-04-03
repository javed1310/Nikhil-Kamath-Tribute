'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useMode } from '../layout/ModeProvider';

export default function FinanceCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const { mode } = useMode();

  useEffect(() => {
    // Hide default cursor on desktop
    document.body.style.cursor = 'none';
    
    // Fallbacks if user doesn't have a fine pointer device (e.g. mobile)
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) {
      document.body.style.cursor = 'auto';
      if (cursorRef.current) cursorRef.current.style.display = 'none';
      if (ringRef.current) ringRef.current.style.display = 'none';
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      // Small leading dot moves instantly
      gsap.to(cursorRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.1,
        ease: 'power2.out'
      });

      // Trailing ring moves smoothly but with a slight delay
      gsap.to(ringRef.current, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.4,
        ease: 'power3.out'
      });
    };

    const handleHoverStart = () => {
      gsap.to(cursorRef.current, { scale: 0.5, opacity: 0 });
      gsap.to(ringRef.current, { 
        scale: 1.5,
        borderColor: mode === 'kata' ? '#387ED1' : '#D4A853',
        backgroundColor: mode === 'kata' ? 'rgba(56, 126, 209, 0.1)' : 'rgba(212, 168, 83, 0.1)',
        duration: 0.3
      });
    };

    const handleHoverEnd = () => {
      gsap.to(cursorRef.current, { scale: 1, opacity: 1 });
      gsap.to(ringRef.current, { 
        scale: 1,
        borderColor: mode === 'kata' ? 'rgba(255,255,255,0.2)' : 'rgba(44,24,16,0.3)',
        backgroundColor: 'transparent',
        duration: 0.3
      });
    };

    window.addEventListener('mousemove', onMouseMove);

    // Apply hover listeners to all links and buttons dynamically
    const applyHoverListeners = () => {
      const interactables = document.querySelectorAll('a, button, [role="button"], input, select, textarea, [data-cursor="hover"]');
      interactables.forEach((el) => {
        el.addEventListener('mouseenter', handleHoverStart);
        el.addEventListener('mouseleave', handleHoverEnd);
      });
    };
    
    // Initial apply
    setTimeout(applyHoverListeners, 1000);
    
    // Use a MutationObserver to catch dynamically added interactive elements
    const observer = new MutationObserver((mutations) => {
      let shouldReapply = false;
      for (const mutation of mutations) {
        if (mutation.addedNodes.length > 0) {
          shouldReapply = true;
          break;
        }
      }
      if (shouldReapply) applyHoverListeners();
    });
    
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.body.style.cursor = 'auto';
      observer.disconnect();
    };
  }, [mode]);

  return (
    <>
      <div 
        ref={cursorRef} 
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[100] transform -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        style={{ background: '#FFF' }}
      />
      <div 
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none z-[99] transform -translate-x-1/2 -translate-y-1/2 border transition-colors duration-300"
        style={{ borderColor: mode === 'kata' ? 'rgba(255,255,255,0.2)' : 'rgba(44,24,16,0.3)' }}
      >
        <div className="absolute top-1/2 left-1/2 w-full h-[1px] bg-current opacity-20 transform -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute top-1/2 left-1/2 h-full w-[1px] bg-current opacity-20 transform -translate-x-1/2 -translate-y-1/2" />
      </div>
    </>
  );
}
