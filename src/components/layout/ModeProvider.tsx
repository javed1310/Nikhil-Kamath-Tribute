'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

type Mode = 'kata' | 'katta';

interface ModeContextType {
  mode: Mode;
  toggleMode: () => void;
  setMode: (mode: Mode) => void;
}

const ModeContext = createContext<ModeContextType>({
  mode: 'kata',
  toggleMode: () => {},
  setMode: () => {},
});

export function useMode() {
  return useContext(ModeContext);
}

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<Mode>('kata');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('nk-mode') as Mode | null;
    if (saved === 'kata' || saved === 'katta') {
      setModeState(saved);
      document.documentElement.setAttribute('data-mode', saved);
    } else {
      document.documentElement.setAttribute('data-mode', 'kata');
    }
  }, []);

  const setMode = useCallback((newMode: Mode) => {
    setModeState(newMode);
    localStorage.setItem('nk-mode', newMode);
    document.documentElement.setAttribute('data-mode', newMode);
  }, []);

  const toggleMode = useCallback(() => {
    setMode(mode === 'kata' ? 'katta' : 'kata');
  }, [mode, setMode]);

  if (!mounted) {
    return <div style={{ visibility: 'hidden' }}>{children}</div>;
  }

  return (
    <ModeContext.Provider value={{ mode, toggleMode, setMode }}>
      {children}
    </ModeContext.Provider>
  );
}
