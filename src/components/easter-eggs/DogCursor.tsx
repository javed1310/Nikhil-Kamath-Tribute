'use client';

import { useEffect, useRef, useState } from 'react';

export default function DogCursor() {
  const [isActive, setIsActive] = useState(false);
  const [dogName, setDogName] = useState('Chase');
  const [dogPos, setDogPos] = useState({ x: 0, y: 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const animRef = useRef<number>(undefined as unknown as number);

  // Track inactivity
  useEffect(() => {
    const resetTimer = () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (isActive) {
        setIsActive(false);
        document.body.style.cursor = 'auto';
      }
      timerRef.current = setTimeout(() => {
        setIsActive(true);
        setDogName(Math.random() > 0.5 ? 'Chase' : 'Grace');
        setDogPos({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
        document.body.style.cursor = 'none';
      }, 90000); // 90 seconds
    };

    const events = ['mousemove', 'keydown', 'scroll', 'click', 'touchstart'];
    events.forEach(event => window.addEventListener(event, resetTimer, { passive: true }));
    resetTimer();

    return () => {
      events.forEach(event => window.removeEventListener(event, resetTimer));
      if (timerRef.current) clearTimeout(timerRef.current);
      document.body.style.cursor = 'auto';
    };
  }, [isActive]);

  // Track mouse position
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  // Animate dog following mouse with lerp
  useEffect(() => {
    if (!isActive) return;

    const animate = () => {
      setDogPos(prev => {
        const dx = mousePos.x - prev.x;
        const dy = mousePos.y - prev.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        setIsRunning(dist > 5);

        return {
          x: prev.x + dx * 0.06,
          y: prev.y + dy * 0.06,
        };
      });
      animRef.current = requestAnimationFrame(animate);
    };

    animRef.current = requestAnimationFrame(animate);
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [isActive, mousePos]);

  // Click to dismiss
  useEffect(() => {
    if (!isActive) return;
    const handleClick = () => {
      setIsActive(false);
      document.body.style.cursor = 'auto';
    };
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, [isActive]);

  if (!isActive) return null;

  const facingLeft = mousePos.x < dogPos.x;

  return (
    <div
      className="fixed pointer-events-none z-[80]"
      style={{
        left: `${dogPos.x - 20}px`,
        top: `${dogPos.y - 20}px`,
        transition: 'none',
      }}
    >
      {/* Dog SVG */}
      <svg
        width="40"
        height="40"
        viewBox="0 0 40 40"
        style={{
          transform: facingLeft ? 'scaleX(-1)' : 'scaleX(1)',
        }}
      >
        {/* Body */}
        <ellipse cx="20" cy="25" rx="12" ry="8" fill="#C4954A" />
        {/* Head */}
        <circle cx="30" cy="18" r="7" fill="#C4954A" />
        {/* Ears */}
        <ellipse cx="26" cy="12" rx="3" ry="5" fill="#A07030" transform="rotate(-15 26 12)" />
        <ellipse cx="34" cy="13" rx="3" ry="5" fill="#A07030" transform="rotate(15 34 13)" />
        {/* Eyes */}
        <circle cx="28" cy="17" r="1.5" fill="#2C1810" />
        <circle cx="33" cy="17" r="1.5" fill="#2C1810" />
        {/* Nose */}
        <circle cx="35" cy="20" r="1.5" fill="#1a1a1a" />
        {/* Tongue (when running) */}
        {isRunning && (
          <ellipse cx="36" cy="23" rx="1.5" ry="2.5" fill="#E74C3C" />
        )}
        {/* Tail */}
        <path
          d={isRunning ? 'M8 22 Q3 15 6 10' : 'M8 22 Q5 18 6 14'}
          stroke="#C4954A"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* Legs */}
        <line x1="14" y1="32" x2="14" y2={isRunning ? '36' : '38'} stroke="#A07030" strokeWidth="2" strokeLinecap="round" />
        <line x1="20" y1="32" x2="20" y2={isRunning ? '38' : '36'} stroke="#A07030" strokeWidth="2" strokeLinecap="round" />
        <line x1="24" y1="32" x2="24" y2={isRunning ? '36' : '38'} stroke="#A07030" strokeWidth="2" strokeLinecap="round" />
        <line x1="18" y1="32" x2="18" y2={isRunning ? '38' : '36'} stroke="#A07030" strokeWidth="2" strokeLinecap="round" />
      </svg>

      {/* Name tooltip */}
      <div
        className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-mono px-2 py-0.5 rounded whitespace-nowrap"
        style={{
          background: 'rgba(0,0,0,0.7)',
          color: '#D4A853',
        }}
      >
        {dogName}, say hi 🐕
      </div>
    </div>
  );
}
