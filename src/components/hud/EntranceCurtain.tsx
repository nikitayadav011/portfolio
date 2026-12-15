import { useEffect, useState } from 'react';
import { worldConfig } from '../../data/worldConfig';

interface EntranceCurtainProps {
  reducedMotion: boolean;
}

/**
 * Brief midnight-cyan entrance sequence introducing Nikita Yadav / NIKKSS.
 */
export function EntranceCurtain({ reducedMotion }: EntranceCurtainProps) {
  const [phase, setPhase] = useState<'visible' | 'fading' | 'gone'>(
    reducedMotion ? 'gone' : 'visible'
  );
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setPhase('gone');
      return;
    }

    const start = performance.now();
    let rafId = 0;
    const tick = (now: number) => {
      const pct = Math.min(100, Math.round(((now - start) / 460) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);

    const fadeTimer = window.setTimeout(() => setPhase('fading'), 520);
    const removeTimer = window.setTimeout(() => setPhase('gone'), 1080);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, [reducedMotion]);

  if (phase === 'gone') return null;

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        display: 'grid',
        placeItems: 'center',
        background:
          'radial-gradient(circle at 50% 42%, rgba(34, 211, 238, 0.12) 0%, #060b1e 38%, #030614 82%)',
        opacity: phase === 'fading' ? 0 : 1,
        pointerEvents: 'none',
        transition: 'opacity 0.56s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <div style={{ width: 'min(420px, 84vw)', textAlign: 'center' }}>
        <div
          className="font-mono"
          style={{
            fontSize: '0.68rem',
            letterSpacing: '0.24em',
            color: '#22d3ee',
            marginBottom: '0.7rem',
          }}
        >
          INITIALIZING UNIVERSE // {String(progress).padStart(3, '0')}%
        </div>

        <div
          className="font-display"
          style={{
            fontSize: 'clamp(1.9rem, 5.5vw, 3.1rem)',
            fontWeight: 800,
            letterSpacing: '0.16em',
            color: '#f8fafc',
            lineHeight: 1.05,
            marginBottom: '1rem',
            textShadow: '0 0 36px rgba(34, 211, 238, 0.38)',
          }}
        >
          {worldConfig.brand.monogram}
        </div>

        <div
          style={{
            height: 2,
            width: '100%',
            background: 'rgba(139, 92, 246, 0.22)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #8b5cf6, #22d3ee)',
              boxShadow: '0 0 14px #22d3ee',
            }}
          />
        </div>

        <div
          className="font-mono"
          style={{
            marginTop: '0.8rem',
            fontSize: '0.62rem',
            letterSpacing: '0.18em',
            color: '#94a3b8',
          }}
        >
          {worldConfig.brand.fullName} // {worldConfig.brand.motto}
        </div>
      </div>
    </div>
  );
}
