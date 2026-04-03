'use client';

import { useEffect, useState, useRef } from 'react';

export default function GrandmasterTerminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [buffer, setBuffer] = useState('');
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [currentMove, setCurrentMove] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const anandMoves = [
    { white: 'e4', black: 'e5', comment: 'Classical opening. Both players claim the center.' },
    { white: 'Nf3', black: 'Nc6', comment: 'Knights out. Standard development.' },
    { white: 'Bb5', black: 'a6', comment: 'Ruy Lopez — the Spanish game. A centuries-old battle plan.' },
    { white: 'Ba4', black: 'Nf6', comment: 'Bishop retreats. Black counter-attacks the e4 pawn.' },
    { white: 'd3', black: 'Be7', comment: 'Quiet preparation. The tension builds.' },
    { white: 'O-O', black: 'b5', comment: 'Castling for safety. Black expands on the queenside.' },
    { white: 'Bb3', black: 'O-O', comment: 'Both kings are safe. The middlegame begins.' },
    { white: 'Nc3', black: 'd6', comment: 'Development continues. Structure over tactics.' },
  ];

  // Listen for e2e4 sequence globally
  useEffect(() => {
    let keyBuffer = '';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isOpen) return;

      keyBuffer += e.key.toLowerCase();
      if (keyBuffer.length > 10) keyBuffer = keyBuffer.slice(-10);

      if (keyBuffer.includes('e2e4')) {
        setIsOpen(true);
        keyBuffer = '';
        setTerminalLines([
          '╔══════════════════════════════════════════════╗',
          '║     GRANDMASTER\'S TERMINAL v1.0              ║',
          '║     ACCESS GRANTED — CLEARANCE: OUTLIER      ║',
          '╚══════════════════════════════════════════════╝',
          '',
          '> Initializing trading algorithm notes...',
          '> Loading Anand vs. Kamath replay engine...',
          '',
          'SYSTEM: Type "replay" to watch the Anand match.',
          'SYSTEM: Type "notes" for trading algorithm notes.',
          'SYSTEM: Type "resign" or press Esc to exit.',
          '',
        ]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Focus input when terminal opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Escape to close
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        setTerminalLines([]);
        setCurrentMove(0);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();

    if (trimmed === 'resign' || trimmed === 'quit' || trimmed === 'exit') {
      setIsOpen(false);
      setTerminalLines([]);
      setCurrentMove(0);
      return;
    }

    if (trimmed === 'replay') {
      setTerminalLines(prev => [
        ...prev,
        `> ${cmd}`,
        '',
        '=== ANAND vs. KAMATH — CHARITY MATCH REPLAY ===',
        '',
        ...anandMoves.map((m, i) =>
          `  ${i + 1}. ${m.white.padEnd(6)} ${m.black.padEnd(6)}  // ${m.comment}`
        ),
        '',
        '  [98.9% accuracy detected — game invalidated]',
        '',
        'SYSTEM: "Chess teaches you to work under a structure,',
        '         yet be creative within that system."',
        '         — but cheating teaches you nothing.',
        '',
      ]);
    } else if (trimmed === 'notes') {
      setTerminalLines(prev => [
        ...prev,
        `> ${cmd}`,
        '',
        '=== TRADING ALGORITHM NOTES (CLASSIFIED) ===',
        '',
        '  [NOTE 001] Pair Trading Core Logic:',
        '    if correlation(A, B) > 0.85:',
        '      if spread > 2σ: short_overvalued(A), long_undervalued(B)',
        '      if spread < -2σ: reverse',
        '',
        '  [NOTE 002] Risk Management:',
        '    max_position_size = portfolio * 0.02',
        '    stop_loss = entry * 0.97',
        '    "Never risk more than you can afford to lose twice"',
        '',
        '  [NOTE 003] Market Regime Detection:',
        '    VIX < 15: trending regime → momentum strategies',
        '    VIX > 25: mean-reversion regime → pair trading',
        '    VIX > 40: crisis regime → hedge everything, sit tight',
        '',
        '  [NOTE 004] Personal Rule:',
        '    "If you can\'t explain the trade in one sentence,',
        '     you don\'t understand it well enough to make it."',
        '',
      ]);
    } else if (trimmed === 'help') {
      setTerminalLines(prev => [
        ...prev,
        `> ${cmd}`,
        'Available commands: replay, notes, help, resign',
        '',
      ]);
    } else {
      setTerminalLines(prev => [
        ...prev,
        `> ${cmd}`,
        `SYSTEM: Unknown command "${trimmed}". Type "help" for options.`,
        '',
      ]);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: 'rgba(0, 0, 0, 0.95)' }}
    >
      <div
        className="w-full max-w-3xl h-[80vh] rounded-lg overflow-hidden crt-effect relative"
        style={{
          background: '#0a0a0a',
          border: '1px solid #00ff0033',
          boxShadow: '0 0 60px rgba(0, 255, 0, 0.1), inset 0 0 60px rgba(0, 0, 0, 0.5)',
        }}
      >
        {/* Scanline overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,0,0.015) 2px, rgba(0,255,0,0.015) 4px)',
          }}
        />

        {/* Terminal header */}
        <div
          className="flex items-center justify-between px-4 py-2"
          style={{ borderBottom: '1px solid #00ff0022' }}
        >
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500 cursor-pointer" onClick={() => setIsOpen(false)} />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <span className="font-mono text-xs" style={{ color: '#00ff0066' }}>
            grandmaster@nk-terminal ~ (e2e4)
          </span>
          <span className="font-mono text-xs" style={{ color: '#00ff0033' }}>
            ESC to close
          </span>
        </div>

        {/* Terminal content */}
        <div
          className="h-[calc(100%-80px)] overflow-y-auto p-4 font-mono text-sm"
          style={{ color: '#00ff00' }}
        >
          {terminalLines.map((line, i) => (
            <div key={i} className="min-h-[1.4em] whitespace-pre-wrap" style={{ opacity: 0.9 }}>
              {line}
            </div>
          ))}
        </div>

        {/* Input */}
        <div
          className="absolute bottom-0 left-0 right-0 flex items-center px-4 py-3"
          style={{ borderTop: '1px solid #00ff0022', background: '#0a0a0a' }}
        >
          <span className="font-mono text-sm mr-2" style={{ color: '#00ff00' }}>{'>'}</span>
          <input
            ref={inputRef}
            type="text"
            className="flex-1 bg-transparent font-mono text-sm outline-none"
            style={{ color: '#00ff00', caretColor: '#00ff00' }}
            value={buffer}
            onChange={e => setBuffer(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && buffer.trim()) {
                handleCommand(buffer);
                setBuffer('');
              }
            }}
            autoFocus
          />
          <span
            className="w-2 h-4 ml-1"
            style={{
              background: '#00ff00',
              animation: 'pulse-glow 0.8s infinite',
            }}
          />
        </div>
      </div>
    </div>
  );
}
