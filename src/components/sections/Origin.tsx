'use client';

import { useEffect, useRef, useState } from 'react';
import { useMode } from '../layout/ModeProvider';

const chessNotations = ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Ba4', 'd6', 'c3', 'Bd7', 'd4', 'Nge7', 'Bb3', 'h6', 'Nbd2', 'Ng6'];

const lifeChapters = [
  { pos: [0, 0], title: 'Shimoga', desc: 'Born 1986. A small town in Karnataka, far from Dalal Street.', highlight: false },
  { pos: [1, 0], title: 'Middle Class', desc: 'Father was a banker. Ordinary household, extraordinary ambition.', highlight: false },
  { pos: [2, 1], title: 'Chess Discovery', desc: 'Age 12: Found chess. Found structure. Found thinking.', highlight: true },
  { pos: [3, 2], title: 'School Dropout', desc: 'Age 14: Left school. The knight\'s L-shape move—unconventional.', highlight: true },
  { pos: [4, 2], title: 'Call Center', desc: '₹8,000/month salary. Night shifts. Day trading dreams.', highlight: false },
  { pos: [5, 3], title: 'First Trade', desc: 'Age 17: Bought a ₹4 penny stock. Saw what nobody else did.', highlight: true },
  { pos: [6, 4], title: 'Sub-Broker', desc: 'Got licensed. 15,000 hours of screen time begins.', highlight: false },
  { pos: [7, 5], title: 'Kamath & Associates', desc: '2006: First company. Proprietary trading. The real game starts.', highlight: true },
];

export default function Origin() {
  const { mode } = useMode();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [knightPos, setKnightPos] = useState({ row: 0, col: 0 });
  const [quoteChars, setQuoteChars] = useState(0);
  const [activeChapter, setActiveChapter] = useState<number | null>(null);

  const quote = "Chess teaches you how to work under a structure, yet be creative within that system.";

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Knight movement animation
  useEffect(() => {
    if (!isVisible) return;
    const moves = [
      { row: 0, col: 0 },
      { row: 2, col: 1 },
      { row: 3, col: 3 },
      { row: 5, col: 2 },
      { row: 3, col: 3 },
      { row: 5, col: 4 },
      { row: 7, col: 5 },
    ];
    let i = 0;
    const interval = setInterval(() => {
      if (i < moves.length) {
        setKnightPos(moves[i]);
        i++;
      } else {
        clearInterval(interval);
      }
    }, 1200);
    return () => clearInterval(interval);
  }, [isVisible]);

  // Quote letter-by-letter animation
  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setQuoteChars(prev => {
          if (prev >= quote.length) {
            clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 35);
      return () => clearInterval(interval);
    }, 2000);
    return () => clearTimeout(timer);
  }, [isVisible, quote.length]);

  return (
    <section
      id="origin-section"
      data-section="origin"
      ref={sectionRef}
      className="section-container relative"
      style={{ background: 'var(--bg-primary)' }}
    >
      {/* Floating chess notation particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {chessNotations.map((notation, i) => (
          <div
            key={i}
            className="absolute font-mono text-xs opacity-0"
            style={{
              left: `${10 + (i * 5.5) % 80}%`,
              top: `${5 + (i * 7.3) % 80}%`,
              color: 'var(--text-muted)',
              opacity: isVisible ? 0.15 : 0,
              animation: isVisible
                ? `particle-drift ${15 + i * 2}s linear infinite ${i * 0.8}s`
                : 'none',
              ['--dx' as string]: `${(i % 2 ? 1 : -1) * (50 + i * 10)}px`,
              ['--dy' as string]: `${-100 - i * 20}px`,
            }}
          >
            {notation}
          </div>
        ))}
      </div>

      <div className="section-content">
        {/* Section header */}
        <div className="mb-12">
          <div className="gold-line mb-4" />
          <h2 className="text-section" style={{ color: 'var(--text-primary)' }}>
            {mode === 'kata' ? 'Shimoga → Trading Floor' : 'The Chess of Life'}
          </h2>
          <p className="mt-2 text-lg" style={{ color: 'var(--text-secondary)' }}>
            An 8×8 grid. Each square, a chapter. Each move, a life decision.
          </p>
        </div>

        {/* Chess Grid */}
        <div className="grid grid-cols-4 md:grid-cols-8 gap-1 max-w-5xl mx-auto mb-16">
          {Array.from({ length: 64 }).map((_, idx) => {
            const row = Math.floor(idx / 8);
            const col = idx % 8;
            const isDark = (row + col) % 2 === 1;
            const chapter = lifeChapters.find(
              c => c.pos[0] === col && c.pos[1] === row
            );
            const isKnightHere = knightPos.row === row && knightPos.col === col;
            const isActive = activeChapter !== null && lifeChapters[activeChapter]?.pos[0] === col && lifeChapters[activeChapter]?.pos[1] === row;

            return (
              <div
                key={idx}
                className={`relative aspect-square flex items-center justify-center cursor-pointer transition-all duration-700 group ${
                  chapter ? 'hover:scale-105 hover:z-10 hover:-translate-y-2' : ''
                }`}
                style={{
                  background: isDark
                    ? mode === 'kata' ? 'rgba(56, 126, 209, 0.05)' : 'rgba(139, 90, 43, 0.05)'
                    : mode === 'kata' ? 'rgba(17, 24, 39, 0.3)' : 'rgba(250, 248, 244, 0.3)',
                  backdropFilter: 'blur(8px)',
                  border: chapter?.highlight
                    ? '1px solid rgba(212, 168, 83, 0.5)'
                    : '1px solid rgba(255, 255, 255, 0.03)',
                  borderRadius: '8px',
                  boxShadow: isActive 
                    ? '0 10px 30px rgba(212, 168, 83, 0.2), inset 0 1px 1px rgba(255,255,255,0.1)' 
                    : chapter ? '0 4px 6px rgba(0,0,0,0.1), inset 0 1px 1px rgba(255,255,255,0.05)' : 'none',
                }}
                onClick={() => {
                  if (chapter) {
                    const chapterIdx = lifeChapters.indexOf(chapter);
                    setActiveChapter(activeChapter === chapterIdx ? null : chapterIdx);
                  }
                }}
              >
                {/* Knight piece */}
                {isKnightHere && isVisible && (
                  <div
                    className="absolute inset-0 flex items-center justify-center z-20 transition-all duration-700"
                    style={{ fontSize: '1.8rem' }}
                  >
                    ♞
                  </div>
                )}

                {/* Chapter content */}
                {chapter && !isKnightHere && (
                  <div className="absolute inset-0 flex items-center justify-center p-1">
                    <span
                      className="text-[9px] md:text-xs font-display font-semibold text-center leading-tight"
                      style={{
                        color: chapter.highlight ? 'var(--accent-gold)' : 'var(--text-secondary)',
                      }}
                    >
                      {chapter.title}
                    </span>
                  </div>
                )}

                {/* Hover tooltip */}
                {chapter && (
                  <div
                    className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 rounded-lg text-xs max-w-48 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-30"
                    style={{
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <strong className="font-display">{chapter.title}</strong>
                    <p className="mt-1" style={{ color: 'var(--text-secondary)' }}>{chapter.desc}</p>
                  </div>
                )}

                {/* Grid notation */}
                {row === 7 && (
                  <span
                    className="absolute bottom-0.5 right-1 text-[8px] font-mono"
                    style={{ color: 'var(--text-muted)', opacity: 0.3 }}
                  >
                    {String.fromCharCode(97 + col)}
                  </span>
                )}
                {col === 0 && (
                  <span
                    className="absolute top-0.5 left-1 text-[8px] font-mono"
                    style={{ color: 'var(--text-muted)', opacity: 0.3 }}
                  >
                    {8 - row}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Active chapter detail */}
        {activeChapter !== null && (
          <div
            className="max-w-2xl mx-auto mb-12 p-6 rounded-2xl animate-fade-in-up"
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--accent-gold)',
              borderLeftWidth: '3px',
            }}
          >
            <h3 className="text-xl font-display font-semibold" style={{ color: 'var(--accent-gold)' }}>
              {lifeChapters[activeChapter].title}
            </h3>
            <p className="mt-2" style={{ color: 'var(--text-secondary)' }}>
              {lifeChapters[activeChapter].desc}
            </p>
          </div>
        )}

        {/* Quote */}
        <div className="max-w-3xl mx-auto text-center pt-8">
          <blockquote className="text-quote-lg">
            <span style={{ color: 'var(--accent-gold)', opacity: 0.6 }}>&ldquo;</span>
            <span style={{ color: 'var(--text-primary)' }}>
              {quote.slice(0, quoteChars)}
            </span>
            <span
              className="inline-block w-0.5 h-6 ml-0.5 align-middle"
              style={{
                background: 'var(--accent-gold)',
                animation: quoteChars < quote.length ? 'pulse-glow 0.8s infinite' : 'none',
                opacity: quoteChars < quote.length ? 1 : 0,
              }}
            />
            {quoteChars >= quote.length && (
              <span style={{ color: 'var(--accent-gold)', opacity: 0.6 }}>&rdquo;</span>
            )}
          </blockquote>
          <p className="mt-4 text-sm font-mono" style={{ color: 'var(--text-muted)' }}>
            — Nikhil Kamath
          </p>
        </div>
      </div>
    </section>
  );
}
