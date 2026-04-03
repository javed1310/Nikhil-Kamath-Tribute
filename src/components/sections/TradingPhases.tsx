'use client';

import { useEffect, useRef, useState } from 'react';
import { useMode } from '../layout/ModeProvider';
import AnimatedCounter from '../ui/AnimatedCounter';

const phases = [
  {
    number: 1,
    title: 'Penny Stocks',
    years: '2003–2005',
    subtitle: 'The Chaos',
    description: 'Age 17. ₹4 penny stocks. ₹8,000 salary from a call center. Pure noise, pure instinct. No system, just survival.',
    stats: [{ label: 'Starting Capital', value: '₹8,000' }, { label: 'Strategy', value: 'None — gut feel' }],
    bgStyle: 'chaos',
  },
  {
    number: 2,
    title: 'Value Investing',
    years: '2005–2008',
    subtitle: 'The Order',
    description: 'Benjamin Graham. Balance sheets. Margin of safety. The penny stock gambler becomes a disciplined investor reading annual reports.',
    stats: [{ label: 'Influence', value: 'Benjamin Graham' }, { label: 'Method', value: 'Fundamental Analysis' }],
    bgStyle: 'order',
  },
  {
    number: 3,
    title: 'Technical Analysis',
    years: '2008–2012',
    subtitle: 'The Patterns',
    description: 'Japanese candlesticks. Steve Nison. Charts become the language. Price action tells stories that fundamentals can\'t.',
    stats: [{ label: 'Influence', value: 'Steve Nison' }, { label: 'Method', value: 'Candlestick Charting' }],
    bgStyle: 'patterns',
  },
  {
    number: 4,
    title: 'Pair Trading',
    years: '2012–2018',
    subtitle: 'The Algorithm',
    description: 'Correlation-based strategies. Market-neutral positions. Algorithmic execution. The art becomes science.',
    stats: [{ label: 'Strategy', value: 'Market Neutral' }, { label: 'Edge', value: 'Statistical Arbitrage' }],
    bgStyle: 'algorithm',
  },
  {
    number: 5,
    title: 'Social + Macro',
    years: '2018–Present',
    subtitle: 'The Data Stream',
    description: 'Social sentiment. Macro overlays. Global capital flows. The trader becomes an allocator, the allocator becomes a builder.',
    stats: [{ label: 'AUM', value: '₹1,500 Cr+' }, { label: 'Philosophy', value: 'Macro + Sentiment' }],
    bgStyle: 'stream',
  },
];

export default function TradingPhases() {
  const { mode } = useMode();
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePhase, setActivePhase] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="trading-section"
      data-section="trading"
      ref={containerRef}
      className="section-container"
      style={{
        background: 'var(--bg-primary)',
        minHeight: '100vh',
      }}
    >
      <div className="section-content">
        {/* Header */}
        <div className="mb-8">
          <div className="gold-line mb-4" />
          <h2 className="text-section" style={{ color: 'var(--text-primary)' }}>
            {mode === 'kata' ? '5 Phases of Market Mastery' : 'An Evolution'}
          </h2>
          <p className="mt-2 text-lg" style={{ color: 'var(--text-secondary)' }}>
            From penny stock chaos to macro brilliance — a 20-year trading evolution.
          </p>
        </div>

        {/* Phase navigation tabs */}
        <div className="inline-flex gap-1 mb-12 p-1.5 rounded-full overflow-x-auto" style={{
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(12px)',
          border: '1px solid var(--glass-border)',
          boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)'
        }}>
          {phases.map((phase, i) => (
            <button
              key={i}
              onClick={() => setActivePhase(i)}
              className="flex-shrink-0 px-6 py-2.5 rounded-full text-sm font-display font-semibold transition-all duration-500 cursor-pointer relative overflow-hidden group"
              style={{
                background: activePhase === i 
                  ? mode === 'kata' ? 'linear-gradient(180deg, #387ED1, #2563EB)' : 'linear-gradient(180deg, #D4A853, #B08B40)'
                  : 'transparent',
                color: activePhase === i ? '#FFF' : 'var(--text-secondary)',
                boxShadow: activePhase === i ? '0 4px 10px rgba(0,0,0,0.2), inset 0 1px 1px rgba(255,255,255,0.3)' : 'none',
              }}
            >
              <span className="font-mono text-xs opacity-60 mr-2 group-hover:opacity-100 transition-opacity">0{phase.number}</span>
              {phase.title}
            </button>
          ))}
        </div>

        {/* Active phase content */}
        <div className="relative" style={{ minHeight: '500px' }}>
          {phases.map((phase, i) => (
            <div
              key={i}
              className={`absolute inset-0 transition-all duration-700 ${
                activePhase === i ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8 pointer-events-none'
              }`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center h-full">
                {/* Visual Side */}
                <div className="relative aspect-square max-h-[500px] rounded-2xl overflow-hidden">
                  {/* Phase 1: Chaos particles */}
                  {mounted && phase.bgStyle === 'chaos' && (
                    <div className="w-full h-full relative" style={{ background: '#0A0A0F' }}>
                      {Array.from({ length: 60 }).map((_, j) => (
                        <div
                          key={j}
                          className="absolute w-1 h-1 rounded-full"
                          style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            background: j % 3 === 0 ? '#EB5757' : j % 3 === 1 ? '#00B386' : '#D4A853',
                            opacity: 0.6,
                            animation: `particle-drift ${3 + Math.random() * 5}s linear infinite`,
                            ['--dx' as string]: `${(Math.random() - 0.5) * 200}px`,
                            ['--dy' as string]: `${(Math.random() - 0.5) * 200}px`,
                          }}
                        />
                      ))}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-8xl font-display font-bold opacity-10" style={{ color: '#EB5757' }}>
                          ₹4
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Phase 2: Clean balance sheet */}
                  {phase.bgStyle === 'order' && (
                    <div className="w-full h-full p-8 flex flex-col justify-center" style={{ background: '#FEFDFB' }}>
                      <div className="space-y-4">
                        <div className="flex justify-between border-b border-gray-200 pb-2">
                          <span className="font-serif text-gray-700">Total Assets</span>
                          <span className="font-mono text-gray-900">₹12,45,000</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-200 pb-2">
                          <span className="font-serif text-gray-700">Book Value</span>
                          <span className="font-mono text-gray-900">₹8,72,000</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-200 pb-2">
                          <span className="font-serif text-gray-700">Margin of Safety</span>
                          <span className="font-mono font-bold" style={{ color: '#00B386' }}>42.3%</span>
                        </div>
                        <div className="flex justify-between pt-2">
                          <span className="font-serif text-gray-700 font-semibold">Intrinsic Value</span>
                          <span className="font-mono font-bold text-gray-900">₹15,20,000</span>
                        </div>
                      </div>
                      <div className="mt-8 text-center">
                        <span className="text-sm font-serif italic text-gray-500">
                          &ldquo;Price is what you pay. Value is what you get.&rdquo;
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Phase 3: Candlestick pattern */}
                  {mounted && phase.bgStyle === 'patterns' && (
                    <div className="w-full h-full flex items-end justify-center gap-2 p-8" style={{ background: '#0A0A0F' }}>
                      {Array.from({ length: 20 }).map((_, j) => {
                        const isGreen = Math.random() > 0.4;
                        const bodyH = 30 + Math.random() * 80;
                        const wickH = 10 + Math.random() * 30;
                        return (
                          <div key={j} className="flex flex-col items-center" style={{ opacity: isVisible ? 1 : 0, transition: `opacity 0.5s ${j * 100}ms` }}>
                            <div style={{ width: '1px', height: `${wickH}px`, background: isGreen ? '#00B386' : '#EB5757' }} />
                            <div style={{
                              width: '12px',
                              height: `${bodyH}px`,
                              background: isGreen ? '#00B386' : '#EB5757',
                              borderRadius: '1px',
                              opacity: 0.8,
                            }} />
                            <div style={{ width: '1px', height: `${wickH * 0.7}px`, background: isGreen ? '#00B386' : '#EB5757' }} />
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Phase 4: Algorithmic correlation lines */}
                  {mounted && phase.bgStyle === 'algorithm' && (
                    <div className="w-full h-full relative" style={{ background: '#0A0A0F' }}>
                      <svg viewBox="0 0 400 400" className="w-full h-full">
                        {Array.from({ length: 5 }).map((_, j) => {
                          const points = Array.from({ length: 20 }).map((_, k) => {
                            const x = k * 20;
                            const y = 200 + Math.sin(k * 0.5 + j * 1.2) * (50 + j * 20);
                            return `${x},${y}`;
                          }).join(' ');
                          const colors = ['#387ED1', '#00B386', '#D4A853', '#8B5CF6', '#EB5757'];
                          return (
                            <polyline
                              key={j}
                              points={points}
                              fill="none"
                              stroke={colors[j]}
                              strokeWidth="1.5"
                              opacity="0.6"
                            />
                          );
                        })}
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="font-mono text-xs px-3 py-1 rounded" style={{
                          background: 'rgba(56, 126, 209, 0.1)',
                          color: '#387ED1',
                          border: '1px solid rgba(56, 126, 209, 0.3)',
                        }}>
                          ρ = 0.94
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Phase 5: Data stream */}
                  {mounted && phase.bgStyle === 'stream' && (
                    <div className="w-full h-full relative overflow-hidden" style={{ background: '#0A0A0F' }}>
                      {Array.from({ length: 8 }).map((_, j) => (
                        <div
                          key={j}
                          className="absolute w-full font-mono text-xs whitespace-nowrap"
                          style={{
                            top: `${j * 12.5}%`,
                            color: j % 2 === 0 ? '#00B38644' : '#387ED144',
                            animation: `ticker-scroll ${15 + j * 3}s linear infinite`,
                            animationDirection: j % 2 === 0 ? 'normal' : 'reverse',
                          }}
                        >
                          NIFTY +1.2% ▲ SENSEX 72,450 ▲ BTC $67,200 ▼ ETH $3,400 ▲ GOLD ₹62,500 ▲ USD/INR 83.2 ▼ VIX 14.2 ▼ CRUDE $78.5 ▲&nbsp;&nbsp;
                          NIFTY +1.2% ▲ SENSEX 72,450 ▲ BTC $67,200 ▼ ETH $3,400 ▲ GOLD ₹62,500 ▲ USD/INR 83.2 ▼ VIX 14.2 ▼ CRUDE $78.5 ▲
                        </div>
                      ))}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-center">
                          <div className="text-data-lg" style={{ color: '#D4A853' }}>$3.3B</div>
                          <div className="text-sm font-mono mt-2" style={{ color: '#9CA3AF' }}>Net Worth — Forbes 2025</div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Content Side */}
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <span className="text-5xl font-mono font-bold" style={{ color: 'var(--accent-gold)', opacity: 0.3 }}>
                      0{phase.number}
                    </span>
                    <div>
                      <h3 className="text-2xl font-display font-bold" style={{ color: 'var(--text-primary)' }}>
                        {phase.title}
                      </h3>
                      <p className="font-mono text-sm" style={{ color: 'var(--accent-blue)' }}>{phase.years}</p>
                    </div>
                  </div>

                  <p className="text-lg leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {phase.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    {phase.stats.map((stat, j) => (
                      <div
                        key={j}
                        className="p-4 rounded-xl"
                        style={{
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-color)',
                        }}
                      >
                        <div className="text-xs font-mono uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                          {stat.label}
                        </div>
                        <div className="text-sm font-display font-semibold" style={{ color: 'var(--accent-gold)' }}>
                          {stat.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
