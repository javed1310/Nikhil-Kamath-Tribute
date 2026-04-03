'use client';

import { useState, useEffect, useRef } from 'react';
import { useMode } from '../layout/ModeProvider';
import { episodes, podcastCategories } from '@/data/podcasts';

export default function Podcast() {
  const { mode } = useMode();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedEpisode, setSelectedEpisode] = useState<number | null>(null);
  const [mouseY, setMouseY] = useState(0.5);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const filteredEpisodes = activeFilter === 'all'
    ? episodes
    : episodes.filter(e => e.category === activeFilter);

  const featuredGuests = episodes.filter(e => e.featured);

  return (
    <section
      id="podcast-section"
      data-section="podcast"
      ref={sectionRef}
      className="section-container relative"
      style={{ background: 'var(--bg-primary)' }}
      onMouseMove={(e) => {
        const rect = sectionRef.current?.getBoundingClientRect();
        if (rect) setMouseY((e.clientY - rect.top) / rect.height);
      }}
    >
      {/* Audio waveform background */}
      {mounted && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <div className="flex items-center gap-0.5 h-32 opacity-[0.06]">
            {Array.from({ length: 80 }).map((_, i) => (
              <div
                key={i}
                className="w-1 rounded-full transition-all duration-500"
                style={{
                  background: 'var(--accent-gold)',
                  height: `${20 + Math.sin(i * 0.3 + mouseY * 10) * 40 + Math.cos(i * 0.5) * 20}%`,
                }}
              />
            ))}
          </div>
        </div>
      )}

      <div className="section-content relative z-10">
        {/* Header */}
        <div className="mb-8">
          <div className="gold-line mb-4" />
          <h2 className="text-section" style={{ color: 'var(--text-primary)' }}>
            {mode === 'kata' ? 'WTF is — Podcast Data' : 'Conversations That Matter'}
          </h2>
          <p className="mt-2 text-lg max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
            India&apos;s most fearless conversations. Every episode, a philosophical question most people are afraid to ask.
          </p>
        </div>

        {/* Featured guests */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {featuredGuests.map((guest, i) => (
            <div
              key={i}
              className="relative group cursor-pointer overflow-hidden rounded-2xl transition-all duration-500 hover:scale-[1.02]"
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-color)',
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(40px)',
                transitionDelay: `${i * 200}ms`,
              }}
              onClick={() => setSelectedEpisode(episodes.indexOf(guest))}
            >
              {/* Avatar gradient bg */}
              <div
                className="h-40 flex items-center justify-center relative"
                style={{
                  background: `linear-gradient(135deg, ${guest.avatarColor}22, ${guest.avatarColor}44)`,
                }}
              >
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-3xl font-display font-bold"
                  style={{
                    background: `linear-gradient(135deg, ${guest.avatarColor}, ${guest.avatarColor}88)`,
                    color: '#fff',
                    boxShadow: `0 8px 32px ${guest.avatarColor}44`,
                  }}
                >
                  {guest.guest.split(' ').map(w => w[0]).join('').slice(0, 2)}
                </div>
                {/* Views badge */}
                {guest.views && (
                  <div
                    className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-xs font-mono font-semibold"
                    style={{
                      background: 'rgba(0,0,0,0.6)',
                      color: '#00B386',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    ▶ {guest.views}
                  </div>
                )}
              </div>
              <div className="p-5">
                <span className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--accent-gold)' }}>
                  Featured
                </span>
                <h3 className="text-lg font-display font-bold mt-1" style={{ color: 'var(--text-primary)' }}>
                  {guest.guest}
                </h3>
                <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
                  {guest.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {podcastCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className="px-4 py-1.5 rounded-full text-xs font-display font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer"
              style={{
                background: activeFilter === cat.id ? 'var(--accent-gold)' : 'var(--bg-surface)',
                color: activeFilter === cat.id ? '#0A0A0F' : 'var(--text-secondary)',
                border: '1px solid var(--border-color)',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Guest cards masonry */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {filteredEpisodes.map((ep, i) => (
            <div
              key={ep.guest}
              className="break-inside-avoid cursor-pointer group rounded-xl p-5 transition-all duration-500 hover:scale-[1.02]"
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-color)',
                opacity: isVisible ? 1 : 0,
                transitionDelay: `${i * 80}ms`,
              }}
              onClick={() => setSelectedEpisode(episodes.indexOf(ep))}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{
                    background: `${ep.avatarColor}22`,
                    color: ep.avatarColor,
                    border: `1px solid ${ep.avatarColor}33`,
                  }}
                >
                  {ep.guest.split(' ').map(w => w[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <div className="font-display font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                    {ep.guest}
                  </div>
                  {ep.views && (
                    <div className="text-[10px] font-mono" style={{ color: 'var(--accent-green)' }}>
                      ▶ {ep.views} views
                    </div>
                  )}
                </div>
              </div>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>{ep.title}</p>
              <div className="mt-3 text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                {podcastCategories.find(c => c.id === ep.category)?.label}
              </div>
            </div>
          ))}
        </div>

        {/* Episode modal */}
        {selectedEpisode !== null && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedEpisode(null)}
          >
            <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
            <div
              className="relative max-w-lg w-full p-8 rounded-2xl"
              style={{
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-color)',
              }}
              onClick={e => e.stopPropagation()}
            >
              <button
                className="absolute top-4 right-4 text-xl cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
                onClick={() => setSelectedEpisode(null)}
              >
                ✕
              </button>
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold"
                  style={{
                    background: `${episodes[selectedEpisode].avatarColor}22`,
                    color: episodes[selectedEpisode].avatarColor,
                  }}
                >
                  {episodes[selectedEpisode].guest.split(' ').map(w => w[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <div className="font-display font-bold" style={{ color: 'var(--text-primary)' }}>
                    {episodes[selectedEpisode].guest}
                  </div>
                  <div className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    {episodes[selectedEpisode].title}
                  </div>
                </div>
              </div>
              <div className="gold-line mb-4" />
              <blockquote className="text-quote" style={{ color: 'var(--text-primary)' }}>
                &ldquo;{episodes[selectedEpisode].coreQuestion}&rdquo;
              </blockquote>
              <p className="mt-4 text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                The question that defined this conversation
              </p>
            </div>
          </div>
        )}

        {/* Never-ending ticker */}
        <div className="mt-16 overflow-hidden">
          <div className="flex animate-ticker">
            {Array.from({ length: 3 }).map((_, rep) => (
              <div key={rep} className="flex items-center whitespace-nowrap mr-6">
                {episodes.map((ep, j) => (
                  <span key={j} className="font-display text-sm mx-4" style={{ color: 'var(--text-muted)', opacity: 0.4 }}>
                    {ep.guest}
                    <span className="mx-3 opacity-30">·</span>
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
