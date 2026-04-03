'use client';

import { useState, useEffect, useRef } from 'react';

const sectionNames = [
  'Hero', 'Origin', 'Library', 'Trading', 'Zerodha',
  'Constellation', 'Podcast', 'Giving Pledge', 'Ledger',
];

export default function ScrollProgress() {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [activeSection, setActiveSection] = useState(0);
  const [hoveredCandle, setHoveredCandle] = useState<number | null>(null);
  const [wasScrollingDown, setWasScrollingDown] = useState(true);
  const lastScrollRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = Math.min(scrollTop / docHeight, 1);
      setScrollPercent(percent);

      const direction = scrollTop > lastScrollRef.current;
      setWasScrollingDown(direction);
      lastScrollRef.current = scrollTop;

      // Determine active section
      const sections = document.querySelectorAll('[data-section]');
      sections.forEach((section, i) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
          setActiveSection(i);
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCandles = sectionNames.length;
  const candleHeight = 100 / totalCandles;

  return (
    <div
      className="fixed right-3 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-0"
      style={{ height: '60vh' }}
    >
      {/* Price line spine */}
      <svg
        width="40"
        height="100%"
        viewBox={`0 0 40 ${totalCandles * 50}`}
        className="overflow-visible"
      >
        {sectionNames.map((name, i) => {
          const y = i * 50;
          const isActive = i === activeSection;
          const isPast = i < activeSection;
          const isFuture = i > activeSection;

          // Candle dimensions
          const candleWidth = 14;
          const candleX = 20 - candleWidth / 2;
          const wickX = 20;

          // If scrolling up on active section, briefly show red
          const isRed = isActive && !wasScrollingDown;
          const candleColor = isRed ? 'var(--candle-red)' : isPast || isActive ? 'var(--candle-green)' : 'var(--border-color)';

          // Fill height for active candle
          const fillRatio = isActive
            ? Math.max(0.1, (scrollPercent - (i / totalCandles)) * totalCandles)
            : isPast ? 1 : 0;
          const bodyHeight = 30;
          const fillHeight = Math.min(bodyHeight, bodyHeight * fillRatio);

          return (
            <g
              key={name}
              onMouseEnter={() => setHoveredCandle(i)}
              onMouseLeave={() => setHoveredCandle(null)}
              style={{ cursor: 'pointer' }}
              onClick={() => {
                const section = document.querySelectorAll('[data-section]')[i];
                section?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {/* Upper wick */}
              <line
                x1={wickX} y1={y + 2}
                x2={wickX} y2={y + 10}
                stroke={candleColor}
                strokeWidth={1.5}
                opacity={isFuture ? 0.3 : 0.8}
              />
              {/* Candle body (outline) */}
              <rect
                x={candleX} y={y + 10}
                width={candleWidth} height={bodyHeight}
                rx={2}
                fill="none"
                stroke={candleColor}
                strokeWidth={1}
                opacity={isFuture ? 0.2 : 0.6}
              />
              {/* Candle body (fill) */}
              <rect
                x={candleX} y={y + 10 + (bodyHeight - fillHeight)}
                width={candleWidth} height={fillHeight}
                rx={2}
                fill={candleColor}
                opacity={isFuture ? 0.1 : 0.8}
              />
              {/* Lower wick */}
              <line
                x1={wickX} y1={y + 40}
                x2={wickX} y2={y + 48}
                stroke={candleColor}
                strokeWidth={1.5}
                opacity={isFuture ? 0.3 : 0.8}
              />
              {/* Glow effect for active */}
              {isActive && (
                <rect
                  x={candleX - 2} y={y + 8}
                  width={candleWidth + 4} height={bodyHeight + 4}
                  rx={3}
                  fill="none"
                  stroke={candleColor}
                  strokeWidth={0.5}
                  opacity={0.4}
                  filter="url(#glow)"
                />
              )}
            </g>
          );
        })}

        {/* Glow filter */}
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* Tooltip */}
      {hoveredCandle !== null && (
        <div
          className="absolute right-12 px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap pointer-events-none"
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-primary)',
            top: `${(hoveredCandle / totalCandles) * 100}%`,
            transform: 'translateY(-50%)',
          }}
        >
          {sectionNames[hoveredCandle]}
        </div>
      )}
    </div>
  );
}
