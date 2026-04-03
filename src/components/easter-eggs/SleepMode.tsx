'use client';

import { useEffect, useState } from 'react';

export default function SleepMode() {
  const [showBanner, setShowBanner] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Check if already dismissed this session
    if (sessionStorage.getItem('nk-sleep-dismissed')) return;

    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const totalMinutes = hours * 60 + minutes;

    // Between midnight (0:00) and 6:30 AM
    if (totalMinutes < 390) { // 6.5 * 60 = 390
      setShowBanner(true);
      document.documentElement.setAttribute('data-sleep-mode', 'true');
    }
  }, []);

  const dismiss = () => {
    setDismissed(true);
    setShowBanner(false);
    sessionStorage.setItem('nk-sleep-dismissed', 'true');
    document.documentElement.removeAttribute('data-sleep-mode');
  };

  if (!showBanner || dismissed) return null;

  return (
    <div
      className="fixed top-0 left-0 right-0 z-[90] px-4 py-3 flex items-center justify-center gap-4"
      style={{
        background: 'rgba(10, 10, 15, 0.95)',
        borderBottom: '1px solid rgba(212, 168, 83, 0.2)',
        backdropFilter: 'blur(10px)',
      }}
    >
      <span className="text-lg">😴</span>
      <span className="font-body text-sm" style={{ color: '#9CA3AF' }}>
        Nikhil averages <span className="font-mono font-bold" style={{ color: '#D4A853' }}>5.5 hours</span> of sleep.
        You really shouldn&apos;t be here right now.
      </span>
      <button
        onClick={dismiss}
        className="text-xs font-mono underline cursor-pointer ml-2"
        style={{ color: '#6B7280' }}
      >
        dismiss
      </button>
    </div>
  );
}
