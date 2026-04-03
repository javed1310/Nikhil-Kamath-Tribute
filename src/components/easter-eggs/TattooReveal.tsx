'use client';

import { useEffect, useRef } from 'react';

export default function TattooReveal() {
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const activeElementRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement;
      if (!target || !['P', 'SPAN', 'LI', 'BLOCKQUOTE', 'DIV'].includes(target.tagName)) return;
      if (target.closest('[data-no-tattoo]')) return;

      timeoutRef.current = setTimeout(() => {
        // Morph font
        target.style.transition = 'font-family 0.5s ease, letter-spacing 0.5s ease';
        target.style.fontFamily = "'Rock Salt', cursive";
        target.style.letterSpacing = '0.05em';
        activeElementRef.current = target;

        // Show tooltip
        const tooltip = document.createElement('div');
        tooltip.id = 'tattoo-tooltip';
        tooltip.textContent = 'BE HERE NOW — right arm, always.';
        tooltip.style.cssText = `
          position: fixed;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          background: rgba(10, 10, 15, 0.9);
          color: #D4A853;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 12px;
          font-family: 'JetBrains Mono', monospace;
          z-index: 100;
          border: 1px solid rgba(212, 168, 83, 0.3);
          opacity: 0;
          transition: opacity 0.3s;
          pointer-events: none;
        `;
        document.body.appendChild(tooltip);
        requestAnimationFrame(() => { tooltip.style.opacity = '1'; });
      }, 3000);
    };

    const handlePointerUp = () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      if (activeElementRef.current) {
        activeElementRef.current.style.fontFamily = '';
        activeElementRef.current.style.letterSpacing = '';
        activeElementRef.current = null;
      }
      const tooltip = document.getElementById('tattoo-tooltip');
      if (tooltip) {
        tooltip.style.opacity = '0';
        setTimeout(() => tooltip.remove(), 300);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('pointerup', handlePointerUp);
    document.addEventListener('pointercancel', handlePointerUp);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('pointercancel', handlePointerUp);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return null; // This component has no visible UI — it's a global event listener
}
