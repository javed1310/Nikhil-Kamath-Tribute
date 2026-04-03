import Link from 'next/link';

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6"
      style={{ background: '#0A0A0F' }}
    >
      {/* Toilet flush animation */}
      <div className="relative w-48 h-48 mb-12">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Toilet bowl */}
          <ellipse cx="100" cy="130" rx="65" ry="35" fill="none" stroke="#387ED1" strokeWidth="2" opacity="0.3" />
          <ellipse cx="100" cy="130" rx="50" ry="25" fill="none" stroke="#387ED1" strokeWidth="1" opacity="0.15" />
          {/* Tank */}
          <rect x="70" y="70" width="60" height="45" rx="8" fill="none" stroke="#387ED1" strokeWidth="2" opacity="0.3" />
          {/* Handle */}
          <line x1="130" y1="85" x2="145" y2="85" stroke="#D4A853" strokeWidth="2.5" strokeLinecap="round" />

          {/* Spiraling document */}
          <g>
            <animateTransform
              attributeName="transform"
              type="rotate"
              values="0 100 130;360 100 130"
              dur="4s"
              repeatCount="indefinite"
            />
            <rect
              x="90" y="115" width="20" height="25" rx="2"
              fill="none" stroke="#EB5757" strokeWidth="1.5"
              opacity="0.6"
            >
              <animate
                attributeName="opacity"
                values="0.6;0.3;0.6"
                dur="4s"
                repeatCount="indefinite"
              />
            </rect>
            {/* Text lines on document */}
            <line x1="94" y1="121" x2="106" y2="121" stroke="#EB5757" strokeWidth="0.8" opacity="0.4" />
            <line x1="94" y1="125" x2="104" y2="125" stroke="#EB5757" strokeWidth="0.8" opacity="0.4" />
            <line x1="94" y1="129" x2="108" y2="129" stroke="#EB5757" strokeWidth="0.8" opacity="0.4" />
            <line x1="94" y1="133" x2="102" y2="133" stroke="#EB5757" strokeWidth="0.8" opacity="0.4" />
          </g>

          {/* Spiral water effect */}
          {[0, 1, 2].map(i => (
            <ellipse
              key={i}
              cx="100" cy="130"
              rx={30 - i * 8}
              ry={15 - i * 4}
              fill="none"
              stroke="#387ED1"
              strokeWidth="0.8"
              opacity={0.1 + i * 0.05}
              strokeDasharray="4 6"
            >
              <animateTransform
                attributeName="transform"
                type="rotate"
                values={`0 100 130;${360 * (i % 2 === 0 ? 1 : -1)} 100 130`}
                dur={`${3 + i}s`}
                repeatCount="indefinite"
              />
            </ellipse>
          ))}
        </svg>
      </div>

      {/* Headline */}
      <h1
        className="text-hero text-center mb-4"
        style={{ color: '#F0F0F5', fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
      >
        Page Not Found.
      </h1>

      {/* Subtext */}
      <p
        className="text-lg text-center max-w-md mb-10"
        style={{ color: '#9CA3AF' }}
      >
        Much like Nikhil&apos;s first business plan, this link has been{' '}
        <span style={{ color: '#EB5757' }}>flushed</span>.
      </p>

      {/* CTA */}
      <Link
        href="/"
        className="px-8 py-3 rounded-xl font-display font-semibold text-sm transition-all duration-300 hover:scale-105"
        style={{
          background: 'var(--accent-gold)',
          color: '#0A0A0F',
          boxShadow: '0 4px 20px rgba(212, 168, 83, 0.3)',
        }}
      >
        Start Over (Like he did) →
      </Link>

      {/* Footer */}
      <p className="mt-12 text-xs font-mono" style={{ color: '#6B7280' }}>
        Error 404 · Some dreams are meant to be flushed
      </p>
    </div>
  );
}
