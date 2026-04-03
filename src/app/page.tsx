'use client';

import dynamic from 'next/dynamic';
import { ModeProvider } from '@/components/layout/ModeProvider';
import { InsightProvider } from '@/components/gamification/InsightHUD';
import Header from '@/components/layout/Header';
import SmoothScroll from '@/components/layout/SmoothScroll';
import ScrollProgress from '@/components/layout/ScrollProgress';
import Hero from '@/components/sections/Hero';
import Origin from '@/components/sections/Origin';
import TradingPhases from '@/components/sections/TradingPhases';
import Zerodha from '@/components/sections/Zerodha';
import Podcast from '@/components/sections/Podcast';
import GivingPledge from '@/components/sections/GivingPledge';
import Ledger from '@/components/sections/Ledger';
import NoiseOverlay from '@/components/ui/NoiseOverlay';
import FinanceCursor from '@/components/ui/FinanceCursor';

// Lazy-load heavy components
const Library3D = dynamic(() => import('@/components/sections/Library3D'), {
  ssr: false,
  loading: () => (
    <section data-section="library" className="section-container flex items-center justify-center" style={{ background: 'var(--bg-primary)' }}>
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-4" style={{ borderColor: 'var(--accent-gold)', borderTopColor: 'transparent' }} />
        <p className="font-mono text-sm" style={{ color: 'var(--text-muted)' }}>Loading library...</p>
      </div>
    </section>
  ),
});

const Constellation = dynamic(() => import('@/components/sections/Constellation'), {
  ssr: false,
  loading: () => (
    <section data-section="constellation" className="section-container flex items-center justify-center" style={{ background: '#0A0A0F' }}>
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin mx-auto mb-4" style={{ borderColor: '#D4A853', borderTopColor: 'transparent' }} />
        <p className="font-mono text-sm" style={{ color: '#6B7280' }}>Mapping constellation...</p>
      </div>
    </section>
  ),
});

const InsightHUD = dynamic(() => import('@/components/gamification/InsightHUD'), { ssr: false });

// Easter eggs — all lazy loaded
const GrandmasterTerminal = dynamic(() => import('@/components/easter-eggs/GrandmasterTerminal'), { ssr: false });
const SleepMode = dynamic(() => import('@/components/easter-eggs/SleepMode'), { ssr: false });
const LastSundayDetox = dynamic(() => import('@/components/easter-eggs/LastSundayDetox'), { ssr: false });
const DogCursor = dynamic(() => import('@/components/easter-eggs/DogCursor'), { ssr: false });
const TattooReveal = dynamic(() => import('@/components/easter-eggs/TattooReveal'), { ssr: false });

export default function Home() {
  return (
    <ModeProvider>
      <InsightProvider>
        <SmoothScroll>
          <NoiseOverlay />
          <FinanceCursor />
          <Header />
          <ScrollProgress />
          <InsightHUD />

          <main>
            <Hero />
            <Origin />
            <Library3D />
            <TradingPhases />
            <Zerodha />
            <Constellation />
            <Podcast />
            <GivingPledge />
            <Ledger />
          </main>

          {/* Footer */}
          <footer
            className="py-12 text-center"
            style={{ background: 'var(--bg-primary)', borderTop: '1px solid var(--border-color)' }}
          >
            <div className="max-w-4xl mx-auto px-6">
              <div className="font-display text-lg font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
                Built as a tribute. Not affiliated.
              </div>
              <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
                This is a fan-made interactive experience celebrating Nikhil Kamath&apos;s journey.
                All data sourced from public records, interviews, and published material.
              </p>
              <div className="flex items-center justify-center gap-4 text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                <span>₹4 → ₹27,000 Cr</span>
                <span>·</span>
                <span>Last Sunday of every month — Nikhil goes dark. So does this site.</span>
              </div>
              <div className="mt-6 text-xs" style={{ color: 'var(--text-muted)', opacity: 0.5 }}>
                Hint: Try typing <span className="font-mono">e2e4</span> anywhere on the site.
              </div>
            </div>
          </footer>

          {/* Easter Eggs */}
          <GrandmasterTerminal />
          <SleepMode />
          <LastSundayDetox />
          <DogCursor />
          <TattooReveal />
        </SmoothScroll>
      </InsightProvider>
    </ModeProvider>
  );
}
