'use client';

import { useState, useEffect, useCallback, createContext, useContext } from 'react';

const LEVELS = [
  { title: 'Penny Stock Rookie', xp: 0 },
  { title: 'Sub-Broker', xp: 100 },
  { title: 'Kamath & Associates', xp: 250 },
  { title: 'Zerodha Founder', xp: 500 },
  { title: 'True Beacon', xp: 800 },
  { title: 'Giving Pledge Signatory', xp: 1200 },
  { title: 'Outlier', xp: 2000 },
];

interface InsightContextType {
  xp: number;
  level: number;
  levelTitle: string;
  addXP: (amount: number, source: string) => void;
  easterEggsFound: Set<string>;
  markEasterEgg: (id: string) => void;
}

const InsightContext = createContext<InsightContextType>({
  xp: 0,
  level: 0,
  levelTitle: 'Penny Stock Rookie',
  addXP: () => {},
  easterEggsFound: new Set(),
  markEasterEgg: () => {},
});

export function useInsightPoints() {
  return useContext(InsightContext);
}

export function InsightProvider({ children }: { children: React.ReactNode }) {
  const [xp, setXP] = useState(0);
  const [easterEggsFound, setEasterEggsFound] = useState<Set<string>>(new Set());

  useEffect(() => {
    const saved = localStorage.getItem('nk-xp');
    if (saved) setXP(parseInt(saved, 10));

    const eggs = localStorage.getItem('nk-eggs');
    if (eggs) setEasterEggsFound(new Set(JSON.parse(eggs)));
  }, []);

  const addXP = useCallback((amount: number, source: string) => {
    setXP(prev => {
      const next = prev + amount;
      localStorage.setItem('nk-xp', String(next));
      return next;
    });
  }, []);

  const markEasterEgg = useCallback((id: string) => {
    setEasterEggsFound(prev => {
      const next = new Set(prev);
      if (!next.has(id)) {
        next.add(id);
        localStorage.setItem('nk-eggs', JSON.stringify([...next]));
        addXP(50, `Easter egg: ${id}`);
      }
      return next;
    });
  }, [addXP]);

  const level = LEVELS.reduce((acc, l, i) => (xp >= l.xp ? i : acc), 0);
  const levelTitle = LEVELS[level].title;

  return (
    <InsightContext.Provider value={{ xp, level, levelTitle, addXP, easterEggsFound, markEasterEgg }}>
      {children}
    </InsightContext.Provider>
  );
}

export default function InsightHUD() {
  const { xp, level, levelTitle, easterEggsFound } = useInsightPoints();
  const [isCollapsed, setIsCollapsed] = useState(true);

  const currentLevelXP = LEVELS[level].xp;
  const nextLevelXP = LEVELS[Math.min(level + 1, LEVELS.length - 1)].xp;
  const progress = nextLevelXP > currentLevelXP
    ? ((xp - currentLevelXP) / (nextLevelXP - currentLevelXP)) * 100
    : 100;

  return (
    <div className="fixed top-20 right-4 z-40">
      {/* Collapsed: just a small badge */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-full cursor-pointer transition-all duration-300 hover:scale-105"
        style={{
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(12px)',
          border: '1px solid var(--glass-border)',
        }}
      >
        <div
          className="w-2 h-2 rounded-full"
          style={{ background: 'var(--accent-gold)' }}
        />
        <span className="text-[10px] font-mono" style={{ color: 'var(--text-secondary)' }}>
          {xp} XP
        </span>
        <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
          {isCollapsed ? '▼' : '▲'}
        </span>
      </button>

      {/* Expanded panel */}
      {!isCollapsed && (
        <div
          className="mt-2 w-56 p-4 rounded-xl animate-fade-in"
          style={{
            background: 'var(--glass-bg)',
            backdropFilter: 'blur(16px)',
            border: '1px solid var(--glass-border)',
          }}
        >
          <div className="text-xs font-mono uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
            Level {level + 1}
          </div>
          <div className="text-sm font-display font-bold mb-3" style={{ color: 'var(--accent-gold)' }}>
            {levelTitle}
          </div>

          {/* XP bar */}
          <div className="mb-3">
            <div className="flex justify-between text-[10px] font-mono mb-1" style={{ color: 'var(--text-muted)' }}>
              <span>{xp} XP</span>
              <span>{nextLevelXP} XP</span>
            </div>
            <div
              className="h-1.5 rounded-full overflow-hidden"
              style={{ background: 'var(--border-color)' }}
            >
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(progress, 100)}%`,
                  background: 'var(--accent-gold)',
                }}
              />
            </div>
          </div>

          {/* Easter eggs found */}
          <div className="text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
            Easter Eggs: {easterEggsFound.size}/8
          </div>
          <div className="flex gap-1 mt-1">
            {['terminal', 'electron', 'sunday', 'chatbot', 'sleep', 'dog', 'tattoo', '404'].map(egg => (
              <div
                key={egg}
                className="w-4 h-4 rounded-sm flex items-center justify-center text-[8px]"
                style={{
                  background: easterEggsFound.has(egg) ? 'var(--accent-gold)' : 'var(--border-color)',
                  color: easterEggsFound.has(egg) ? '#0A0A0F' : 'var(--text-muted)',
                }}
              >
                {easterEggsFound.has(egg) ? '✓' : '?'}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
