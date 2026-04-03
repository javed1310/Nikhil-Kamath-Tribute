'use client';

import { useEffect, useRef, useState } from 'react';
import { useMode } from '../layout/ModeProvider';
import { books, bookCategories } from '@/data/books';

export default function Library3D() {
  const { mode } = useMode();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeBook, setActiveBook] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>('all');
  const [hoveredBook, setHoveredBook] = useState<number | null>(null);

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

  const filteredBooks = filter === 'all'
    ? books
    : books.filter(b => b.category === filter);

  return (
    <section
      id="library-section"
      data-section="library"
      ref={sectionRef}
      className="section-container"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="section-content">
        {/* Header */}
        <div className="mb-8">
          <div className="gold-line mb-4" />
          <h2 className="text-section" style={{ color: 'var(--text-primary)' }}>
            {mode === 'kata' ? '500+ Books. 15,000 Hours.' : 'The Library'}
          </h2>
          <p className="mt-2 text-lg max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            &ldquo;Read 500 books and tell me your life hasn&apos;t changed. I dare you.&rdquo;
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          <button
            onClick={() => setFilter('all')}
            className="px-4 py-1.5 rounded-full text-xs font-display font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer"
            style={{
              background: filter === 'all' ? 'var(--accent-gold)' : 'var(--bg-surface)',
              color: filter === 'all' ? '#0A0A0F' : 'var(--text-secondary)',
              border: '1px solid var(--border-color)',
            }}
          >
            All ({books.length})
          </button>
          {bookCategories.map(cat => {
            const count = books.filter(b => b.category === cat.id).length;
            return (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                className="px-4 py-1.5 rounded-full text-xs font-display font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer"
                style={{
                  background: filter === cat.id ? cat.color : 'var(--bg-surface)',
                  color: filter === cat.id ? '#0A0A0F' : 'var(--text-secondary)',
                  border: `1px solid ${filter === cat.id ? cat.color : 'var(--border-color)'}`,
                }}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        {/* 3D-style Bookshelf */}
        <div className="relative" style={{ perspective: '1200px' }}>
          {/* Shelf rows */}
          {[0, 1, 2].map(shelfRow => {
            const startIdx = shelfRow * Math.ceil(filteredBooks.length / 3);
            const endIdx = Math.min(startIdx + Math.ceil(filteredBooks.length / 3), filteredBooks.length);
            const shelfBooks = filteredBooks.slice(startIdx, endIdx);

            return (
              <div key={shelfRow} className="mb-4">
                {/* Books row */}
                <div className="flex items-end gap-1 overflow-x-auto pb-2 px-4" style={{ minHeight: '180px' }}>
                  {shelfBooks.map((book, bookIdx) => {
                    const globalIdx = startIdx + bookIdx;
                    const height = 120 + (book.title.length % 5) * 12;
                    const width = 28 + (book.title.length % 3) * 6;
                    const isHovered = hoveredBook === globalIdx;
                    const isActive = activeBook === globalIdx;

                    return (
                      <div
                        key={`${book.title}-${bookIdx}`}
                        className="flex-shrink-0 relative cursor-pointer transition-all duration-500 group"
                        style={{
                          width: `${width}px`,
                          height: `${height}px`,
                          transform: isVisible
                            ? `translateY(0) ${isHovered ? 'translateY(-12px) rotateY(-8deg)' : ''}`
                            : 'translateY(60px)',
                          opacity: isVisible ? 1 : 0,
                          transitionDelay: `${bookIdx * 30}ms`,
                          transformStyle: 'preserve-3d',
                        }}
                        onMouseEnter={() => setHoveredBook(globalIdx)}
                        onMouseLeave={() => setHoveredBook(null)}
                        onClick={() => setActiveBook(isActive ? null : globalIdx)}
                      >
                        {/* Book spine */}
                        <div
                          className="w-full h-full rounded-sm flex items-center justify-center relative overflow-hidden"
                          style={{
                            background: `linear-gradient(135deg, ${book.color}dd, ${book.color}99)`,
                            boxShadow: isHovered
                              ? `4px 4px 20px ${book.color}44, inset 1px 0 0 rgba(255,255,255,0.2)`
                              : 'inset 1px 0 0 rgba(255,255,255,0.1), 2px 2px 8px rgba(0,0,0,0.3)',
                            borderLeft: '2px solid rgba(0,0,0,0.15)',
                            borderRight: '1px solid rgba(0,0,0,0.1)',
                          }}
                        >
                          {/* Spine text */}
                          <div
                            className="absolute inset-0 flex items-center justify-center"
                            style={{
                              writingMode: 'vertical-rl',
                              textOrientation: 'mixed',
                              transform: 'rotate(180deg)',
                            }}
                          >
                            <span className="text-[8px] font-display font-semibold text-white/90 px-1 truncate">
                              {book.title.length > 20 ? book.title.slice(0, 18) + '…' : book.title}
                            </span>
                          </div>
                          {/* Spine decoration */}
                          <div className="absolute top-2 left-0 right-0 h-px bg-white/20" />
                          <div className="absolute bottom-2 left-0 right-0 h-px bg-white/20" />
                        </div>

                        {/* Hover tooltip */}
                        {isHovered && !isActive && (
                          <div
                            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-4 py-3 rounded-xl text-xs whitespace-nowrap z-50 pointer-events-none"
                            style={{
                              background: 'var(--bg-surface)',
                              border: '1px solid var(--border-color)',
                              color: 'var(--text-primary)',
                              boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                            }}
                          >
                            <div className="font-display font-semibold">{book.title}</div>
                            <div className="mt-0.5" style={{ color: 'var(--text-muted)' }}>{book.author}</div>
                            <div className="mt-1.5 text-[10px]" style={{ color: 'var(--accent-gold)' }}>
                              Click to read lesson →
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Shelf */}
                <div
                  className="h-3 rounded-sm mx-2"
                  style={{
                    background: mode === 'kata'
                      ? 'linear-gradient(180deg, #2a1f14 0%, #1a1210 100%)'
                      : 'linear-gradient(180deg, #8B5A2B 0%, #6B4423 100%)',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Active book detail panel */}
        {activeBook !== null && filteredBooks[activeBook] && (
          <div
            className="mt-12 max-w-2xl mx-auto p-8 rounded-2xl animate-fade-in-up"
            style={{
              background: 'var(--bg-surface)',
              border: `1px solid ${filteredBooks[activeBook].color}44`,
              borderLeftWidth: '4px',
              borderLeftColor: filteredBooks[activeBook].color,
            }}
          >
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-xl font-display font-bold" style={{ color: 'var(--text-primary)' }}>
                  {filteredBooks[activeBook].title}
                </h3>
                <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                  by {filteredBooks[activeBook].author} · Phase {filteredBooks[activeBook].phase}
                </p>
              </div>
              <button
                onClick={() => setActiveBook(null)}
                className="text-xl cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
              >
                ×
              </button>
            </div>
            <div className="gold-line mt-4 mb-4" />
            <p className="text-base" style={{ color: 'var(--text-secondary)' }}>
              <strong style={{ color: 'var(--accent-gold)' }}>Lesson:</strong>{' '}
              {filteredBooks[activeBook].lesson}
            </p>
            {filteredBooks[activeBook].quote && (
              <blockquote className="mt-4 text-quote pl-4" style={{
                borderLeft: `2px solid ${filteredBooks[activeBook].color}`,
                color: 'var(--text-primary)',
              }}>
                &ldquo;{filteredBooks[activeBook].quote}&rdquo;
              </blockquote>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
