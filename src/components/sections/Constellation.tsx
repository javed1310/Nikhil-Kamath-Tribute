'use client';

import { useEffect, useRef, useState, useMemo } from 'react';
import { useMode } from '../layout/ModeProvider';
import { companies, sectorColors } from '@/data/companies';

export default function Constellation() {
  const { mode } = useMode();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });
  const mouseRef = useRef({ x: 0, y: 0 });
  const animRef = useRef<number>(0);
  const nodesRef = useRef<Map<string, { x: number; y: number; size: number; color: string }>>(new Map());

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Canvas-based constellation
  useEffect(() => {
    if (!isVisible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = window.devicePixelRatio || 1;
    const resize = () => {
      const rect = canvas.parentElement!.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    };
    resize();
    window.addEventListener('resize', resize);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = () => canvas.width / dpr;
    const h = () => canvas.height / dpr;

    // Layout nodes
    const layoutNodes = () => {
      const centerX = w() / 2;
      const centerY = h() / 2;
      const nodes = new Map<string, { x: number; y: number; size: number; color: string; company: typeof companies[0] }>();

      // Sun — Zerodha
      const sun = companies.find(c => c.type === 'sun')!;
      nodes.set(sun.name, { x: centerX, y: centerY, size: 35, color: '#D4A853', company: sun });

      // Planets — orbit around sun
      const planets = companies.filter(c => c.type === 'planet');
      const planetRadius = Math.min(w(), h()) * 0.28;
      planets.forEach((p, i) => {
        const angle = (i / planets.length) * Math.PI * 2 - Math.PI / 2;
        const x = centerX + Math.cos(angle) * planetRadius;
        const y = centerY + Math.sin(angle) * planetRadius;
        const size = 10 + (p.size / 100) * 18;
        nodes.set(p.name, { x, y, size, color: sectorColors[p.sector] || '#387ED1', company: p });
      });

      // Moons — orbit around parent planets
      const moons = companies.filter(c => c.type === 'moon');
      moons.forEach((m, i) => {
        const parent = nodes.get(m.parent || '');
        if (!parent) return;
        const moonRadius = 50 + (i % 4) * 20;
        const angle = ((i * 137.5 * Math.PI) / 180); // golden angle
        const x = parent.x + Math.cos(angle) * moonRadius;
        const y = parent.y + Math.sin(angle) * moonRadius;
        nodes.set(m.name, { x, y, size: 4 + (m.size / 100) * 6, color: sectorColors[m.sector] || '#6B7280', company: m });
      });

      return nodes;
    };

    let nodes = layoutNodes();
    nodesRef.current = nodes as any;

    let time = 0;
    const draw = () => {
      time += 0.005;
      const cw = w();
      const ch = h();

      ctx.save();
      ctx.scale(dpr, dpr);

      // Background
      ctx.fillStyle = '#0A0A0F';
      ctx.fillRect(0, 0, cw, ch);

      // Stars
      for (let i = 0; i < 100; i++) {
        const sx = (Math.sin(i * 127.1) * 0.5 + 0.5) * cw;
        const sy = (Math.cos(i * 311.7) * 0.5 + 0.5) * ch;
        const brightness = 0.2 + Math.sin(time * 2 + i) * 0.15;
        ctx.beginPath();
        ctx.arc(sx, sy, 0.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${brightness})`;
        ctx.fill();
      }

      // Connection lines to parent
      companies.forEach(c => {
        if (!c.parent) return;
        const node = nodes.get(c.name);
        const parent = nodes.get(c.parent);
        if (!node || !parent) return;

        ctx.beginPath();
        ctx.moveTo(parent.x, parent.y);
        ctx.lineTo(node.x, node.y);
        ctx.strokeStyle = `${node.color}15`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      });

      // Orbital rings for planets
      const sun = nodes.get('Zerodha');
      if (sun) {
        const planetRadius = Math.min(cw, ch) * 0.28;
        ctx.beginPath();
        ctx.arc(sun.x, sun.y, planetRadius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(212, 168, 83, 0.06)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 8]);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Draw nodes
      nodes.forEach((node, name) => {
        const isHovered = hoveredNode === name;
        const company = (node as any).company;

        // Outer glow
        if (company.type === 'sun' || isHovered) {
          const glowRadius = node.size + (company.type === 'sun' ? 15 : 8);
          const glow = ctx.createRadialGradient(node.x, node.y, node.size * 0.5, node.x, node.y, glowRadius);
          glow.addColorStop(0, `${node.color}33`);
          glow.addColorStop(1, `${node.color}00`);
          ctx.beginPath();
          ctx.arc(node.x, node.y, glowRadius, 0, Math.PI * 2);
          ctx.fillStyle = glow;
          ctx.fill();
        }

        // Node body with bloom effect
        ctx.beginPath();
        ctx.shadowColor = node.color;
        ctx.shadowBlur = isHovered ? 20 : 10;
        ctx.arc(node.x, node.y, isHovered ? node.size * 1.3 : node.size, 0, Math.PI * 2);
        ctx.fillStyle = isHovered ? node.color : `${node.color}cc`;
        ctx.fill();
        ctx.shadowBlur = 0; // Reset

        // Inner highlight
        if (node.size > 6) {
          ctx.beginPath();
          ctx.arc(node.x - node.size * 0.2, node.y - node.size * 0.2, node.size * 0.3, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(255,255,255,0.15)';
          ctx.fill();
        }

        // Label for planets and sun
        if (company.type !== 'moon' || isHovered) {
          ctx.font = `${isHovered ? 'bold' : 'normal'} ${company.type === 'sun' ? 13 : 11}px "Space Grotesk", sans-serif`;
          ctx.fillStyle = isHovered ? '#F0F0F5' : `rgba(240, 240, 245, ${company.type === 'moon' ? 0.6 : 0.8})`;
          ctx.textAlign = 'center';
          ctx.fillText(name, node.x, node.y + node.size + 16);
        }
      });

      ctx.restore();
      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);

    // Mouse interaction
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      mouseRef.current = { x: mx, y: my };

      let found: string | null = null;
      nodes.forEach((node, name) => {
        const dx = mx - node.x;
        const dy = my - node.y;
        if (Math.sqrt(dx * dx + dy * dy) < node.size + 5) {
          found = name;
        }
      });
      setHoveredNode(found);
      setTooltipPos({ x: mx, y: my });
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isVisible, hoveredNode]);

  const hoveredCompany = useMemo(() => {
    if (!hoveredNode) return null;
    return companies.find(c => c.name === hoveredNode);
  }, [hoveredNode]);

  return (
    <section
      id="constellation-section"
      data-section="constellation"
      ref={containerRef}
      className="section-container relative"
      style={{ background: '#0A0A0F' }}
    >
      <div className="section-content">
        {/* Header */}
        <div className="mb-8">
          <div className="gold-line mb-4" />
          <h2 className="text-section" style={{ color: '#F0F0F5' }}>
            {mode === 'kata' ? 'Venture Constellation' : 'A Universe of Ideas'}
          </h2>
          <p className="mt-2 text-lg" style={{ color: '#9CA3AF' }}>
            Zerodha at the center. Every venture, a planet. Every portfolio company, a moon.
          </p>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-4 mb-6">
          {Object.entries(sectorColors).map(([sector, color]) => (
            <div key={sector} className="flex items-center gap-2 text-xs">
              <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
              <span className="font-mono uppercase tracking-wider" style={{ color: '#9CA3AF' }}>
                {sector}
              </span>
            </div>
          ))}
        </div>

        {/* Canvas container */}
        <div className="relative w-full rounded-2xl overflow-hidden" style={{ height: '600px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <canvas ref={canvasRef} className="w-full h-full cursor-crosshair" />

          {/* Tooltip */}
          {hoveredCompany && (
            <div
              className="absolute pointer-events-none z-20 px-4 py-3 rounded-xl max-w-xs"
              style={{
                left: `${Math.min(tooltipPos.x + 15, (containerRef.current?.offsetWidth || 600) - 250)}px`,
                top: `${tooltipPos.y - 10}px`,
                background: 'rgba(17, 24, 39, 0.95)',
                border: `1px solid ${sectorColors[hoveredCompany.sector]}44`,
                backdropFilter: 'blur(10px)',
              }}
            >
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2.5 h-2.5 rounded-full" style={{ background: sectorColors[hoveredCompany.sector] }} />
                <span className="font-display font-bold text-sm" style={{ color: '#F0F0F5' }}>
                  {hoveredCompany.name}
                </span>
              </div>
              <p className="text-xs leading-relaxed mb-1" style={{ color: '#9CA3AF' }}>
                {hoveredCompany.description}
              </p>
              {hoveredCompany.value && (
                <span className="text-xs font-mono" style={{ color: sectorColors[hoveredCompany.sector] }}>
                  {hoveredCompany.value}
                </span>
              )}
              <div className="text-[10px] font-mono mt-1" style={{ color: '#6B7280' }}>
                Est. {hoveredCompany.founded} · {hoveredCompany.sector.toUpperCase()}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
