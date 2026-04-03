'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { milestones } from '@/data/milestones';

const CHART_POINTS = [
  { year: 2003, value: 0.008, label: '₹8,000 salary' },
  { year: 2006, value: 1, label: 'Kamath & Associates' },
  { year: 2010, value: 10, label: 'Zerodha Founded' },
  { year: 2015, value: 500, label: '1M Users' },
  { year: 2019, value: 5000, label: 'True Beacon' },
  { year: 2023, value: 18000, label: 'Giving Pledge' },
  { year: 2025, value: 27000, label: '₹27,000 Cr' },
];

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [titleWords, setTitleWords] = useState<string[]>([]);
  const [visibleWords, setVisibleWords] = useState(0);
  const [chartProgress, setChartProgress] = useState(0);
  const animFrameRef = useRef<number>(0);
  const [dimensions, setDimensions] = useState({ w: 0, h: 0 });

  // Title animation
  useEffect(() => {
    const words = ['The', 'Outlier'];
    setTitleWords(words);

    const timers: NodeJS.Timeout[] = [];
    words.forEach((_, i) => {
      timers.push(setTimeout(() => setVisibleWords(i + 1), 800 + i * 400));
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  // Chart draw animation
  useEffect(() => {
    const start = performance.now();
    const duration = 4000;

    const animate = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setChartProgress(eased);
      if (progress < 1) requestAnimationFrame(animate);
    };

    const timer = setTimeout(() => requestAnimationFrame(animate), 500);
    return () => clearTimeout(timer);
  }, []);

  // Mouse tracking
  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    };
  }, []);

  // Canvas rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      setDimensions({ w: window.innerWidth, h: window.innerHeight });
    };
    resize();
    window.addEventListener('resize', resize);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let running = true;

    const draw = () => {
      if (!running || !ctx) return;
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;

      ctx.save();
      ctx.scale(dpr, dpr);

      // Clear
      ctx.fillStyle = '#0A0A0F';
      ctx.fillRect(0, 0, w, h);

      // Mouse light effect
      const mx = mouseRef.current.x * w;
      const my = mouseRef.current.y * h;
      const lightGrad = ctx.createRadialGradient(mx, my, 0, mx, my, 350);
      lightGrad.addColorStop(0, 'rgba(212, 168, 83, 0.08)');
      lightGrad.addColorStop(0.5, 'rgba(212, 168, 83, 0.03)');
      lightGrad.addColorStop(1, 'rgba(212, 168, 83, 0)');
      ctx.fillStyle = lightGrad;
      ctx.fillRect(0, 0, w, h);

      // Subtle grid
      ctx.strokeStyle = 'rgba(56, 126, 209, 0.04)';
      ctx.lineWidth = 0.5;
      for (let x = 0; x < w; x += 80) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 80) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Draw the chart line
      const chartPadding = { left: w * 0.1, right: w * 0.9, top: h * 0.65, bottom: h * 0.85 };
      const chartW = chartPadding.right - chartPadding.left;
      const chartH = chartPadding.bottom - chartPadding.top;

      // Map points to canvas coords (logarithmic scale for value)
      const maxVal = Math.log10(27000 + 1);
      const points = CHART_POINTS.map((p, i) => ({
        x: chartPadding.left + (i / (CHART_POINTS.length - 1)) * chartW,
        y: chartPadding.bottom - (Math.log10(p.value + 1) / maxVal) * chartH,
        ...p,
      }));

      // Draw visible portion based on progress
      const visibleCount = Math.floor(chartProgress * (points.length - 1));
      const partialProgress = (chartProgress * (points.length - 1)) - visibleCount;

      if (visibleCount >= 0) {
        // Gradient line
        const lineGrad = ctx.createLinearGradient(chartPadding.left, 0, chartPadding.right, 0);
        lineGrad.addColorStop(0, '#387ED1');
        lineGrad.addColorStop(0.5, '#00B386');
        lineGrad.addColorStop(1, '#D4A853');

        ctx.beginPath();
        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = 2.5;
        ctx.lineJoin = 'round';
        ctx.lineCap = 'round';
        
        // Ethereal Glow
        ctx.shadowColor = '#00B386';
        ctx.shadowBlur = 20;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 4;

        for (let i = 0; i <= visibleCount && i < points.length; i++) {
          if (i === 0) {
            ctx.moveTo(points[i].x, points[i].y);
          } else {
            // Smooth curve
            const prev = points[i - 1];
            const cp1x = prev.x + (points[i].x - prev.x) * 0.5;
            const cp1y = prev.y;
            const cp2x = prev.x + (points[i].x - prev.x) * 0.5;
            const cp2y = points[i].y;
            ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, points[i].x, points[i].y);
          }
        }

        // Partial next point
        if (visibleCount < points.length - 1 && partialProgress > 0) {
          const curr = points[visibleCount];
          const next = points[visibleCount + 1];
          const px = curr.x + (next.x - curr.x) * partialProgress;
          const py = curr.y + (next.y - curr.y) * partialProgress;
          const cp1x = curr.x + (next.x - curr.x) * 0.5;
          const cp1y = curr.y;
          const cp2x = curr.x + (next.x - curr.x) * 0.5;
          const cp2y = py;
          ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, px, py);
        }

        ctx.stroke();
        
        // Reset shadow
        ctx.shadowBlur = 0;

        // Glow underneath the line
        ctx.beginPath();
        for (let i = 0; i <= Math.min(visibleCount, points.length - 1); i++) {
          if (i === 0) ctx.moveTo(points[i].x, points[i].y);
          else {
            const prev = points[i - 1];
            const cp1x = prev.x + (points[i].x - prev.x) * 0.5;
            ctx.bezierCurveTo(cp1x, prev.y, cp1x, points[i].y, points[i].x, points[i].y);
          }
        }
        const lastVisibleX = points[Math.min(visibleCount, points.length - 1)].x;
        ctx.lineTo(lastVisibleX, chartPadding.bottom);
        ctx.lineTo(points[0].x, chartPadding.bottom);
        ctx.closePath();
        const fillGrad = ctx.createLinearGradient(0, chartPadding.top, 0, chartPadding.bottom);
        fillGrad.addColorStop(0, 'rgba(0, 179, 134, 0.15)');
        fillGrad.addColorStop(1, 'rgba(0, 179, 134, 0)');
        ctx.fillStyle = fillGrad;
        ctx.fill();

        // Milestone dots
        for (let i = 0; i <= visibleCount && i < points.length; i++) {
          const p = points[i];
          const time = Date.now() / 1000;
          const pulseSize = 4 + Math.sin(time * 2 + i) * 1.5;

          // Outer glow
          ctx.beginPath();
          ctx.arc(p.x, p.y, pulseSize + 4, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(212, 168, 83, 0.15)';
          ctx.fill();

          // Dot
          ctx.beginPath();
          ctx.arc(p.x, p.y, pulseSize, 0, Math.PI * 2);
          ctx.fillStyle = '#D4A853';
          ctx.fill();

          // Inner highlight
          ctx.beginPath();
          ctx.arc(p.x, p.y, pulseSize * 0.4, 0, Math.PI * 2);
          ctx.fillStyle = '#FFF';
          ctx.fill();

          // Label
          ctx.font = '11px "JetBrains Mono", monospace';
          ctx.fillStyle = 'rgba(240, 240, 245, 0.7)';
          ctx.textAlign = 'center';
          ctx.fillText(p.label, p.x, p.y - 16);

          // Year below
          ctx.font = '10px "JetBrains Mono", monospace';
          ctx.fillStyle = 'rgba(156, 163, 175, 0.6)';
          ctx.fillText(String(p.year), p.x, chartPadding.bottom + 16);
        }
      }

      // Floating particles
      const particleTime = Date.now() / 1000;
      for (let i = 0; i < 30; i++) {
        const px = (Math.sin(particleTime * 0.3 + i * 7.3) * 0.5 + 0.5) * w;
        const py = (Math.cos(particleTime * 0.2 + i * 5.1) * 0.5 + 0.5) * h;
        const size = 1 + Math.sin(particleTime + i) * 0.5;
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(56, 126, 209, ${0.1 + Math.sin(particleTime * 0.5 + i) * 0.05})`;
        ctx.fill();
      }

      ctx.restore();
      animFrameRef.current = requestAnimationFrame(draw);
    };

    animFrameRef.current = requestAnimationFrame(draw);

    return () => {
      running = false;
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [chartProgress]);

  return (
    <section
      id="hero-section"
      data-section="hero"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full h-screen overflow-hidden"
      style={{ background: '#0A0A0F' }}
    >
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
        style={{ width: '100%', height: '100%' }}
      />

      {/* Content overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-6">
        {/* Subtitle */}
        <div
          className="text-sm font-mono tracking-[0.3em] uppercase mb-6 opacity-0"
          style={{
            color: '#9CA3AF',
            animation: 'fadeInUp 0.8s ease forwards 0.3s',
          }}
        >
          India&apos;s Youngest Self-Made Billionaire
        </div>

        {/* Main title */}
        <h1 className="text-hero text-center mb-4">
          {titleWords.map((word, i) => (
            <span
              key={i}
              className="inline-block mx-3"
              style={{
                opacity: i < visibleWords ? 1 : 0,
                transform: i < visibleWords ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.95)',
                transition: 'all 1.8s cubic-bezier(0.19, 1, 0.22, 1)',
                filter: i < visibleWords ? 'blur(0px)' : 'blur(12px)',
                color: '#F0F0F5',
              }}
            >
              {word}
            </span>
          ))}
        </h1>

        {/* Name */}
        <div
          className="text-hero-sub font-display tracking-tight opacity-0"
          style={{
            animation: 'fadeInUp 1s ease forwards 1.8s',
          }}
        >
          <span className="gradient-text">NIKHIL KAMATH</span>
        </div>

        {/* Value journey */}
        <div
          className="mt-8 flex items-center gap-6 opacity-0"
          style={{
            animation: 'fadeInUp 1s ease forwards 2.5s',
          }}
        >
          <span className="font-mono text-sm" style={{ color: '#9CA3AF' }}>
            ₹8,000
          </span>
          <div className="w-24 h-px" style={{ background: 'linear-gradient(90deg, #387ED1, #D4A853)' }} />
          <span className="font-mono text-lg font-bold" style={{ color: '#D4A853' }}>
            ₹27,000 Crore
          </span>
        </div>

        {/* Scroll indicator — candlestick */}
        <div
          className="absolute bottom-10 flex flex-col items-center gap-2 opacity-0"
          style={{ animation: 'fadeIn 1s ease forwards 3.5s' }}
        >
          <span className="text-xs font-mono uppercase tracking-widest" style={{ color: '#6B7280' }}>
            Scroll to trade
          </span>
          <div className="animate-candlestick">
            <svg width="20" height="40" viewBox="0 0 20 40">
              {/* Wick top */}
              <line x1="10" y1="0" x2="10" y2="10" stroke="#00B386" strokeWidth="1.5" />
              {/* Body */}
              <rect x="4" y="10" width="12" height="20" rx="2" fill="#00B386" opacity="0.8" />
              {/* Inner glow */}
              <rect x="6" y="12" width="8" height="6" rx="1" fill="#00B386" opacity="0.4" />
              {/* Wick bottom */}
              <line x1="10" y1="30" x2="10" y2="40" stroke="#00B386" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
      </div>

      {/* Vignette overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-5"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, #0A0A0F 100%)',
        }}
      />
    </section>
  );
}
