'use client';

import { useState } from 'react';

export default function WTFChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [userInput, setUserInput] = useState('');
  const [phase, setPhase] = useState<'intro' | 'waiting' | 'response' | 'closing'>('intro');

  const openChat = () => {
    setIsOpen(true);
    setPhase('intro');
    setUserInput('');
  };

  const handleSubmit = () => {
    if (!userInput.trim()) return;
    setPhase('response');
    setTimeout(() => {
      setPhase('closing');
      setTimeout(() => {
        setIsOpen(false);
        setPhase('intro');
        setUserInput('');
      }, 3000);
    }, 2000);
  };

  return (
    <>
      {/* Pulsing rocket icon */}
      <button
        onClick={openChat}
        className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full flex items-center justify-center cursor-pointer group transition-all duration-300 hover:scale-110"
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-color)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
        }}
        aria-label="Open WTF Chatbot"
      >
        <span className="text-2xl group-hover:animate-float">🚀</span>
        {/* Pulse ring */}
        <div
          className="absolute inset-0 rounded-full animate-ping"
          style={{
            border: '1px solid var(--accent-gold)',
            opacity: 0.2,
            animationDuration: '3s',
          }}
        />
      </button>

      {/* Chat bubble */}
      {isOpen && (
        <div
          className="fixed bottom-24 right-6 z-50 w-80 rounded-2xl overflow-hidden"
          style={{
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-color)',
            boxShadow: '0 12px 48px rgba(0,0,0,0.4)',
            animation: 'fadeInUp 0.3s ease',
          }}
        >
          {/* Header */}
          <div
            className="px-4 py-3 flex items-center justify-between"
            style={{ borderBottom: '1px solid var(--border-color)' }}
          >
            <div className="flex items-center gap-2">
              <span className="text-lg">🚀</span>
              <span className="font-display font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                WTF is this Chatbot?
              </span>
            </div>
            <button
              onClick={() => { setIsOpen(false); setPhase('intro'); }}
              className="text-lg cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            >
              ✕
            </button>
          </div>

          {/* Chat content */}
          <div className="p-4 space-y-3" style={{ minHeight: '200px' }}>
            {/* Bot intro message */}
            <div className="flex gap-2">
              <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-sm"
                style={{ background: 'rgba(212, 168, 83, 0.15)' }}>
                🚀
              </div>
              <div className="p-3 rounded-xl rounded-tl-sm text-sm leading-relaxed" style={{
                background: 'var(--bg-elevated)',
                color: 'var(--text-primary)',
                maxWidth: '85%',
              }}>
                So let&apos;s say you are a 14-year-old boy from Indore, okay? And you want to colonize Venus. Where do you begin?
              </div>
            </div>

            {/* User message */}
            {phase === 'response' || phase === 'closing' ? (
              <div className="flex gap-2 justify-end">
                <div className="p-3 rounded-xl rounded-tr-sm text-sm" style={{
                  background: 'var(--accent-gold)',
                  color: '#0A0A0F',
                  maxWidth: '85%',
                }}>
                  {userInput}
                </div>
              </div>
            ) : null}

            {/* Bot response */}
            {(phase === 'response' || phase === 'closing') && (
              <div className="flex gap-2">
                <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-sm"
                  style={{ background: 'rgba(212, 168, 83, 0.15)' }}>
                  🚀
                </div>
                <div className="p-3 rounded-xl rounded-tl-sm text-sm leading-relaxed" style={{
                  background: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                  maxWidth: '85%',
                }}>
                  {phase === 'response' ? (
                    <span className="inline-flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </span>
                  ) : (
                    <>
                      Hmm. Fascinating. But how does one escape emotional gravity?
                      <div className="mt-2 text-xs italic" style={{ color: 'var(--text-muted)' }}>
                        [auto-closing...]
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Input area */}
          {phase === 'intro' && (
            <div className="px-4 pb-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Type anything..."
                  className="flex-1 px-3 py-2 rounded-lg text-sm outline-none font-body"
                  style={{
                    background: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                    border: '1px solid var(--border-color)',
                  }}
                  value={userInput}
                  onChange={e => setUserInput(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') handleSubmit();
                  }}
                  autoFocus
                />
                <button
                  onClick={handleSubmit}
                  className="px-3 py-2 rounded-lg text-sm font-semibold cursor-pointer"
                  style={{
                    background: 'var(--accent-gold)',
                    color: '#0A0A0F',
                  }}
                >
                  →
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}
