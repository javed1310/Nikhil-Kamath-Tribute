'use client';

import { useMode } from './ModeProvider';
import { useState, useEffect } from 'react';

export default function Header() {
  const { mode, toggleMode } = useMode();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 50);
      setHidden(currentY > lastScrollY && currentY > 200);
      setLastScrollY(currentY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div
        className={`mx-auto transition-all duration-500 ${
          scrolled
            ? 'py-2 px-4'
            : 'py-4 px-6'
        }`}
        style={{
          background: scrolled ? 'var(--glass-bg)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--glass-border)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Branding */}
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold text-sm"
              style={{
                background: 'var(--gradient-accent)',
                color: '#0A0A0F',
              }}
            >
              NK
            </div>
            <span
              className={`font-display font-medium tracking-tight transition-all duration-300 ${
                scrolled ? 'text-sm opacity-80' : 'text-base'
              }`}
              style={{ color: 'var(--text-primary)' }}
            >
              Nikhil Kamath
            </span>
          </div>

          {/* Central Mode Toggle */}
          <button
            id="mode-toggle"
            onClick={toggleMode}
            className="relative flex items-center gap-0 rounded-full p-1 transition-all duration-500 cursor-pointer group"
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-color)',
            }}
            aria-label={`Switch to ${mode === 'kata' ? 'Katta' : 'Kata'} mode`}
          >
            <div
              className={`px-4 py-1.5 rounded-full text-xs font-display font-semibold uppercase tracking-widest transition-all duration-500 ${
                mode === 'kata'
                  ? 'text-white'
                  : ''
              }`}
              style={{
                background: mode === 'kata' ? 'var(--accent-blue)' : 'transparent',
                color: mode === 'kata' ? '#fff' : 'var(--text-muted)',
              }}
            >
              Kata
            </div>
            <div
              className={`px-4 py-1.5 rounded-full text-xs font-display font-semibold uppercase tracking-widest transition-all duration-500`}
              style={{
                background: mode === 'katta' ? 'var(--accent-gold)' : 'transparent',
                color: mode === 'katta' ? '#0A0A0F' : 'var(--text-muted)',
              }}
            >
              Katta
            </div>
          </button>

          {/* XP indicator placeholder */}
          <div
            className="flex items-center gap-2 text-xs font-mono"
            style={{ color: 'var(--text-muted)' }}
          >
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: 'var(--accent-green)' }}
            />
            <span>LIVE</span>
          </div>
        </div>
      </div>
    </header>
  );
}
