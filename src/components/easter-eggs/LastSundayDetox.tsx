'use client';

import { useEffect, useState } from 'react';

export default function LastSundayDetox() {
  const [isLastSunday, setIsLastSunday] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [bypassed, setBypassed] = useState(false);

  useEffect(() => {
    const today = new Date();
    const dayOfWeek = today.getDay(); // 0 = Sunday

    if (dayOfWeek !== 0) return;

    // Check if this is the last Sunday of the month
    const nextSunday = new Date(today);
    nextSunday.setDate(today.getDate() + 7);

    if (nextSunday.getMonth() !== today.getMonth()) {
      // This IS the last Sunday
      const cookie = document.cookie.includes('nk-detox-bypass');
      if (!cookie) {
        setIsLastSunday(true);
        setShowModal(true);
        document.documentElement.setAttribute('data-last-sunday', 'true');
      } else {
        setIsLastSunday(true);
        document.documentElement.setAttribute('data-last-sunday', 'true');
      }
    }
  }, []);

  const bypass = () => {
    setShowModal(false);
    setBypassed(true);
    // Cookie expires at end of day
    const midnight = new Date();
    midnight.setHours(23, 59, 59, 999);
    document.cookie = `nk-detox-bypass=true; expires=${midnight.toUTCString()}; path=/`;
  };

  if (!isLastSunday && !showModal) return null;

  return (
    <>
      {/* Full screen modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-[95] flex flex-col items-center justify-center p-8"
          style={{ background: '#1a1a1a' }}
        >
          <h2
            className="text-4xl md:text-6xl font-display font-bold text-center mb-6"
            style={{ color: '#E5E5E5' }}
          >
            Attention = Time.
          </h2>
          <p
            className="text-xl md:text-2xl text-center max-w-xl mb-4"
            style={{ color: '#999' }}
          >
            It is the last Sunday of the month.<br />
            Close this tab. Go outside.
          </p>
          <p className="text-sm mb-12" style={{ color: '#666' }}>
            Nikhil goes dark on the last Sunday of every month. So does this site.
          </p>
          {/* Hidden bypass link */}
          <button
            onClick={bypass}
            className="text-[4px] cursor-pointer hover:text-gray-500 transition-colors"
            style={{ color: '#333' }}
          >
            I know, I know.
          </button>
        </div>
      )}
    </>
  );
}
