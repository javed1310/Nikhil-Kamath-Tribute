'use client';

import { useEffect, useRef, useState } from 'react';
import { useMode } from '../layout/ModeProvider';

const entries = [
  {
    id: 'chess',
    title: 'The Chess Scandal',
    subtitle: 'When a grandmaster\'s accuracy haunted a billionaire',
    timeline: [
      { event: 'Nikhil challenged Viswanathan Anand in a charity chess match', year: '2022' },
      { event: '98.9% move accuracy detected — far above any human capability', year: 'During match' },
      { event: 'Widespread public backlash and accusations of engine use', year: 'After match' },
      { event: 'Nikhil issued a public apology and admitted to using assistance', year: 'Resolution' },
      { event: 'Banned from competitive chess events', year: 'Consequence' },
    ],
    lesson: 'Public trust, once broken, requires years to rebuild. Shortcuts in reputation don\'t compound — they collapse.',
    icon: '♟',
    stat: '98.9%',
    statLabel: 'Move Accuracy',
  },
  {
    id: 'rent',
    title: 'The Rent vs. Buy U-Turn',
    subtitle: 'When philosophy evolves, it\'s growth — not hypocrisy',
    beforeQuote: '"Renting is smarter. Why lock up capital in a depreciating asset when you can deploy it at 20% CAGR?"',
    afterQuote: '"I bought a house. Sometimes the returns on peace of mind don\'t show up on a spreadsheet."',
    lesson: 'The ability to publicly change your mind — especially when millions follow your previous stance — is the rarest form of intellectual honesty.',
    icon: '🏠',
    stat: '180°',
    statLabel: 'Philosophy Shift',
  },
  {
    id: 'flush',
    title: 'The Flushed Business',
    subtitle: 'Every entrepreneur\'s first idea deserves a proper burial',
    description: 'Before Kamath & Associates, before Zerodha, before billions — there was a business plan so bad that Nikhil himself describes it as "flushed down the toilet." The details remain mercifully vague, but the lesson was crystal clear.',
    lesson: 'The most valuable thing about a failed first business isn\'t the experience — it\'s the evidence that you can survive failure and still show up the next morning.',
    icon: '🚽',
    stat: '1st',
    statLabel: 'Failed Venture',
  },
];

export default function Ledger() {
  const { mode } = useMode();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="ledger-section"
      data-section="ledger"
      ref={sectionRef}
      className="section-container"
      style={{
        background: mode === 'kata' ? '#0F0F14' : '#FBF8F3',
      }}
    >
      <div className="section-content max-w-5xl mx-auto">
        {/* Newspaper masthead */}
        <div className="text-center mb-12 pb-6" style={{ borderBottom: `2px solid ${mode === 'kata' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}` }}>
          <div className="text-xs font-mono uppercase tracking-[0.5em] mb-2" style={{ color: 'var(--text-muted)' }}>
            The Daily Kamath · Special Edition
          </div>
          <h2
            className="font-serif text-5xl md:text-6xl font-bold italic"
            style={{ color: 'var(--text-primary)' }}
          >
            The Ledger of Growth
          </h2>
          <div className="flex items-center justify-center gap-4 mt-3 text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
            <span>Vol. XXXVI</span>
            <span>·</span>
            <span>Failures & Controversies</span>
            <span>·</span>
            <span>Lessons Extracted</span>
          </div>
          <div className="mt-4 w-full h-px" style={{ background: mode === 'kata' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)' }} />
        </div>

        {/* Entries */}
        <div className="space-y-16">
          {entries.map((entry, i) => (
            <article
              key={entry.id}
              className="transition-all duration-700"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transitionDelay: `${i * 300}ms`,
              }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Stat sidebar */}
                <div className="lg:col-span-3 flex lg:flex-col items-center lg:items-end gap-2 lg:gap-1 lg:pt-2">
                  <span className="text-4xl">{entry.icon}</span>
                  <div className="text-right">
                    <div className="text-data-lg" style={{ color: 'var(--accent-gold)' }}>
                      {entry.stat}
                    </div>
                    <div className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                      {entry.statLabel}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="lg:col-span-9" style={{ borderLeft: `2px solid var(--border-color)` }}>
                  <div className="pl-6">
                    <h3 className="font-serif text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                      {entry.title}
                    </h3>
                    <p className="text-sm italic mt-1" style={{ color: 'var(--text-muted)' }}>
                      {entry.subtitle}
                    </p>

                    {/* Timeline for chess entry */}
                    {entry.timeline && (
                      <div className="mt-6 space-y-3">
                        {entry.timeline.map((item, j) => (
                          <div key={j} className="flex gap-4 items-start">
                            <div
                              className="flex-shrink-0 w-2 h-2 mt-2 rounded-full"
                              style={{ background: 'var(--accent-gold)' }}
                            />
                            <div>
                              <span className="font-mono text-xs px-2 py-0.5 rounded mr-2" style={{
                                background: 'var(--bg-surface)',
                                color: 'var(--text-muted)',
                              }}>
                                {item.year}
                              </span>
                              <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                                {item.event}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Before/After quotes for rent entry */}
                    {entry.beforeQuote && (
                      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl" style={{ background: 'var(--bg-surface)', border: '1px solid rgba(235, 87, 87, 0.2)' }}>
                          <div className="text-xs font-mono uppercase mb-2" style={{ color: '#EB5757' }}>Before</div>
                          <p className="text-sm font-serif italic" style={{ color: 'var(--text-secondary)' }}>
                            {entry.beforeQuote}
                          </p>
                        </div>
                        <div className="p-4 rounded-xl" style={{ background: 'var(--bg-surface)', border: '1px solid rgba(0, 179, 134, 0.2)' }}>
                          <div className="text-xs font-mono uppercase mb-2" style={{ color: '#00B386' }}>After</div>
                          <p className="text-sm font-serif italic" style={{ color: 'var(--text-secondary)' }}>
                            {entry.afterQuote}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* Description for flush entry */}
                    {entry.description && (
                      <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                        {entry.description}
                      </p>
                    )}

                    {/* Lesson extracted */}
                    <div
                      className="mt-6 p-4 rounded-xl"
                      style={{
                        background: 'rgba(212, 168, 83, 0.06)',
                        borderLeft: '3px solid var(--accent-gold)',
                      }}
                    >
                      <div className="text-xs font-mono uppercase tracking-wider mb-1" style={{ color: 'var(--accent-gold)' }}>
                        Lesson Extracted
                      </div>
                      <p className="text-sm" style={{ color: 'var(--text-primary)' }}>
                        {entry.lesson}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Closing line */}
        <div className="mt-16 text-center">
          <div className="w-full h-px mb-6" style={{ background: 'var(--border-color)' }} />
          <p className="text-sm font-serif italic" style={{ color: 'var(--text-muted)' }}>
            &ldquo;Every mistake I&apos;ve made has been a better teacher than every book I&apos;ve read.&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}
