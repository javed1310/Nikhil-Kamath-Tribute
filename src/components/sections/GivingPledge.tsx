'use client';

import { useEffect, useRef, useState } from 'react';
import { philanthropyOrgs, capitalFlowData, philanthropyStats } from '@/data/philanthropy';
import AnimatedCounter from '../ui/AnimatedCounter';

export default function GivingPledge() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="giving-section"
      data-section="giving"
      ref={sectionRef}
      className="section-container relative overflow-hidden"
      style={{ background: '#F4F1EA' }}
    >
      {/* SVG Alpana watermark pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]">
        <svg viewBox="0 0 800 800" className="w-full h-full">
          <pattern id="alpana" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
            <circle cx="100" cy="100" r="80" fill="none" stroke="#2C1810" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="60" fill="none" stroke="#2C1810" strokeWidth="0.5" />
            <circle cx="100" cy="100" r="40" fill="none" stroke="#2C1810" strokeWidth="0.5" />
            {/* Petal shapes */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => (
              <ellipse
                key={angle}
                cx={100 + Math.cos(angle * Math.PI / 180) * 50}
                cy={100 + Math.sin(angle * Math.PI / 180) * 50}
                rx="15"
                ry="8"
                fill="none"
                stroke="#2C1810"
                strokeWidth="0.5"
                transform={`rotate(${angle}, ${100 + Math.cos(angle * Math.PI / 180) * 50}, ${100 + Math.sin(angle * Math.PI / 180) * 50})`}
              />
            ))}
            {/* Diamond accents */}
            <path d="M100 10 L110 30 L100 50 L90 30 Z" fill="none" stroke="#2C1810" strokeWidth="0.3" />
            <path d="M100 150 L110 170 L100 190 L90 170 Z" fill="none" stroke="#2C1810" strokeWidth="0.3" />
          </pattern>
          <rect width="800" height="800" fill="url(#alpana)" />
        </svg>
      </div>

      <div className="section-content relative z-10 max-w-4xl mx-auto">
        {/* Thin colored line */}
        <div className="w-16 h-0.5 mb-8 mx-auto" style={{ background: '#8B5A2B' }} />

        {/* Large serif quote */}
        <blockquote
          className="text-center mb-16"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <p className="text-quote-lg" style={{ color: '#2C1810' }}>
            &ldquo;I cannot think of a more personally rewarding use of wealth than to give while one is living.&rdquo;
          </p>
          <footer className="mt-6 text-sm font-mono" style={{ color: '#8B7D6B' }}>
            — Nikhil Kamath, Giving Pledge Letter, June 2023
          </footer>
        </blockquote>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-6 mb-16">
          <div className="text-center">
            <div className="text-3xl font-display font-bold" style={{ color: '#2C1810' }}>
              {isVisible && <AnimatedCounter target={36} className="text-3xl" />}
            </div>
            <div className="text-xs font-mono uppercase tracking-wider mt-1" style={{ color: '#8B7D6B' }}>
              Age at signing
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-display font-bold" style={{ color: '#8B5A2B' }}>
              Youngest
            </div>
            <div className="text-xs font-mono uppercase tracking-wider mt-1" style={{ color: '#8B7D6B' }}>
              Indian signatory
            </div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-display font-bold" style={{ color: '#2C1810' }}>
              2023
            </div>
            <div className="text-xs font-mono uppercase tracking-wider mt-1" style={{ color: '#8B7D6B' }}>
              Year of pledge
            </div>
          </div>
        </div>

        {/* Capital Flow Diagram */}
        <div className="mb-16">
          <h3 className="text-center text-xl font-display font-semibold mb-8" style={{ color: '#2C1810' }}>
            Where the Capital Flows
          </h3>

          <div className="relative">
            {/* Source */}
            <div className="text-center mb-8">
              <div
                className="inline-flex items-center gap-3 px-6 py-3 rounded-full"
                style={{ background: '#2C1810', color: '#F4F1EA' }}
              >
                <span className="font-display font-semibold">Nikhil Kamath</span>
                <span className="text-xs font-mono opacity-70">$3.3B</span>
              </div>
            </div>

            {/* Flow lines */}
            <div className="flex justify-center mb-4">
              <div className="w-px h-12" style={{ background: 'linear-gradient(180deg, #2C1810, #8B5A2B)' }} />
            </div>

            {/* Organizations */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {capitalFlowData.channels.map((channel, i) => (
                <div
                  key={i}
                  className="p-5 rounded-xl transition-all duration-700"
                  style={{
                    background: '#FEFDFB',
                    border: '1px solid rgba(44, 24, 16, 0.1)',
                    opacity: isVisible ? 1 : 0,
                    transitionDelay: `${i * 200 + 500}ms`,
                    transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  }}
                >
                  <h4 className="font-display font-semibold" style={{ color: '#8B5A2B' }}>
                    {channel.org}
                  </h4>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {channel.flows.map((flow, j) => (
                      <span
                        key={j}
                        className="px-3 py-1 rounded-full text-xs font-mono"
                        style={{
                          background: 'rgba(74, 93, 35, 0.08)',
                          color: '#4A5D23',
                          border: '1px solid rgba(74, 93, 35, 0.15)',
                        }}
                      >
                        {flow}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* TIME100 Badge */}
        <div className="text-center">
          <div
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl transition-all duration-1000"
            style={{
              background: 'rgba(212, 168, 83, 0.08)',
              border: '2px solid #D4A853',
              opacity: isVisible ? 1 : 0,
              transitionDelay: '1.5s',
            }}
          >
            <div className="text-2xl">🏆</div>
            <div className="text-left">
              <div className="text-sm font-display font-bold" style={{ color: '#2C1810' }}>
                TIME100 Philanthropy 2025
              </div>
              <div className="text-xs font-mono" style={{ color: '#8B7D6B' }}>
                Recognized for impact-driven giving
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
