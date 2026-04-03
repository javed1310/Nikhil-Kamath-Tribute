'use client';

import { useEffect, useRef, useState } from 'react';
import { useMode } from '../layout/ModeProvider';
import AnimatedCounter from '../ui/AnimatedCounter';

const barriers = [
  '0.5% Commission',
  'HNI Only',
  'Gatekept',
  'Minimum ₹50L',
  'Complex Paperwork',
  'Hidden Charges',
  'Demat Fees',
  'Annual Maintenance',
];

export default function Zerodha() {
  const { mode } = useMode();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [brokenBarriers, setBrokenBarriers] = useState<Set<number>>(new Set());
  const [allBroken, setAllBroken] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
          // Auto-break barriers with stagger
          barriers.forEach((_, i) => {
            setTimeout(() => {
              setBrokenBarriers(prev => {
                const next = new Set(prev);
                next.add(i);
                if (next.size === barriers.length) {
                  setTimeout(() => setAllBroken(true), 500);
                }
                return next;
              });
            }, 800 + i * 400);
          });
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section
      id="zerodha-section"
      data-section="zerodha"
      ref={sectionRef}
      className="section-container relative overflow-hidden"
      style={{ background: '#0A0A0F' }}
    >
      {/* ₹20 tiling background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 grid grid-cols-10 grid-rows-10 opacity-[0.03]">
          {Array.from({ length: 100 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center justify-center font-mono text-xl font-bold"
              style={{ color: '#D4A853' }}
            >
              ₹20
            </div>
          ))}
        </div>
      </div>

      <div className="section-content relative z-10">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="gold-line mx-auto mb-4" />
          <h2 className="text-section" style={{ color: '#F0F0F5' }}>
            Zero Barriers. Zero Ads. Zero VC.
          </h2>
          <p className="mt-3 text-lg max-w-2xl mx-auto" style={{ color: '#9CA3AF' }}>
            On August 15, 2010 — India&apos;s Independence Day — Zerodha declared independence from everything wrong with broking.
          </p>
        </div>

        {/* Barrier wall */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 max-w-4xl mx-auto">
          {barriers.map((barrier, i) => {
            const isBroken = brokenBarriers.has(i);
            return (
              <div
                key={i}
                className="relative h-24 rounded-xl flex items-center justify-center overflow-hidden transition-all duration-700"
                style={{
                  background: isBroken ? 'transparent' : 'rgba(235, 87, 87, 0.08)',
                  border: isBroken ? '1px solid rgba(0, 179, 134, 0.3)' : '1px solid rgba(235, 87, 87, 0.2)',
                  transform: isBroken ? 'scale(0.95)' : 'scale(1)',
                }}
              >
                {/* Barrier text — shatters */}
                <span
                  className="font-display font-semibold text-sm text-center px-2 transition-all duration-500"
                  style={{
                    color: isBroken ? 'rgba(235, 87, 87, 0.2)' : '#EB5757',
                    transform: isBroken ? 'scale(0.5) rotate(10deg)' : 'scale(1)',
                    opacity: isBroken ? 0.1 : 1,
                    textDecoration: isBroken ? 'line-through' : 'none',
                  }}
                >
                  {barrier}
                </span>

                {/* Shatter fragments */}
                {isBroken && (
                  <>
                    {[0, 1, 2, 3, 4].map(j => (
                      <div
                        key={j}
                        className="absolute w-3 h-3"
                        style={{
                          background: 'rgba(235, 87, 87, 0.3)',
                          left: `${20 + j * 15}%`,
                          top: `${30 + (j % 3) * 15}%`,
                          transform: `translate(${(j - 2) * 40}px, ${(j % 2 ? -1 : 1) * 30}px) rotate(${j * 45}deg)`,
                          opacity: 0,
                          animation: 'fadeIn 0.3s forwards',
                          clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                          transition: 'all 0.8s ease',
                        }}
                      />
                    ))}
                    {/* Checkmark */}
                    <div
                      className="absolute inset-0 flex items-center justify-center"
                      style={{ animation: 'fadeIn 0.5s forwards 0.3s', opacity: 0 }}
                    >
                      <span style={{ color: '#00B386', fontSize: '28px' }}>✓</span>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Revealed metrics */}
        <div
          className="transition-all duration-1000"
          style={{ opacity: allBroken ? 1 : 0, transform: allBroken ? 'translateY(0)' : 'translateY(30px)' }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-12">
            {[
              { label: 'Clients', value: 16, suffix: 'M+', prefix: '' },
              { label: 'Revenue FY24', value: 9372, suffix: ' Cr', prefix: '₹' },
              { label: 'Net Profit', value: 5496, suffix: ' Cr', prefix: '₹' },
              { label: 'VC Funding', value: 0, suffix: '', prefix: '₹' },
            ].map((metric, i) => (
              <div
                key={i}
                className="text-center p-6 rounded-2xl"
                style={{
                  background: 'rgba(17, 24, 39, 0.6)',
                  border: '1px solid rgba(56, 126, 209, 0.15)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <div className="text-data-lg" style={{ color: i === 3 ? '#D4A853' : '#00B386' }}>
                  {allBroken && (
                    <AnimatedCounter
                      target={metric.value}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                      duration={2500}
                      className="text-3xl md:text-4xl"
                    />
                  )}
                </div>
                <div className="text-xs font-mono uppercase tracking-wider mt-2" style={{ color: '#9CA3AF' }}>
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Bootstrap badge */}
          <div
            className="max-w-md mx-auto p-6 rounded-2xl text-center animate-pulse-glow"
            style={{
              background: 'rgba(212, 168, 83, 0.05)',
              border: '2px solid var(--accent-gold)',
            }}
          >
            <div className="font-mono text-sm mb-2" style={{ color: '#D4A853' }}>BOOTSTRAPPED</div>
            <div className="text-2xl font-display font-bold" style={{ color: '#F0F0F5' }}>
              ₹10 Lakh Seed. Zero VC. Ever.
            </div>
            <div className="mt-2 text-sm" style={{ color: '#9CA3AF' }}>
              The flat fee that changed Indian broking: <span className="font-mono font-bold" style={{ color: '#D4A853' }}>₹20</span> per trade.
            </div>
          </div>
        </div>

        {/* Scrolling ticker */}
        <div className="mt-16 overflow-hidden">
          <div className="flex animate-ticker">
            {Array.from({ length: 4 }).map((_, rep) => (
              <div key={rep} className="flex items-center gap-8 whitespace-nowrap mr-8">
                {['16M+ CLIENTS', '₹9,372 Cr REVENUE', '₹5,496 Cr PROFIT', '₹20 FLAT FEE', 'ZERO VC', '₹10L BOOTSTRAP', '1,400+ EMPLOYEES', 'AUG 15 2010'].map((text, j) => (
                  <span key={j} className="font-mono text-xs tracking-wider" style={{ color: 'rgba(0, 179, 134, 0.4)' }}>
                    {text}
                    <span className="mx-4 opacity-30">◆</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
