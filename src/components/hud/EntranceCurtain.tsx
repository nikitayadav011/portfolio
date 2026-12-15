import { useEffect, useState } from 'react';
import { worldConfig } from '../../data/worldConfig';

interface EntranceCurtainProps {
  reducedMotion: boolean;
}

/**
 * Smooth cosmic starfield entrance sequence introducing Nikita Yadav / Nikkss.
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
      const pct = Math.min(100, Math.round(((now - start) / 480) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);

    const fadeTimer = window.setTimeout(() => setPhase('fading'), 540);
    const removeTimer = window.setTimeout(() => setPhase('gone'), 1120);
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
        background: 'radial-gradient(circle at center, #09183a 0%, #030816 70%)',
        opacity: phase === 'fading' ? 0 : 1,
        pointerEvents: 'none',
        transition: 'opacity 0.58s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <div style={{ width: 'min(420px, 84vw)', textAlign: 'center' }}>
        <div
          className="font-mono"
          style={{
            fontSize: '0.68rem',
            letterSpacing: '0.26em',
            color: '#6bb8ff',
            marginBottom: '0.7rem',
          }}
        >
          ENTERING COSMIC SPACE · {String(progress).padStart(3, '0')}%
        </div>

        <div
          className="font-display"
          style={{
            fontSize: 'clamp(1.8rem, 5vw, 3rem)',
            fontWeight: 800,
            letterSpacing: '0.16em',
            color: '#eef5ff',
            lineHeight: 1.05,
            marginBottom: '1rem',
            textShadow: '0 0 36px rgba(107, 184, 255, 0.4)',
          }}
        >
          {worldConfig.brand.monogram}
        </div>

        <div
          style={{
            height: 2,
            width: '100%',
            background: 'rgba(107, 184, 255, 0.16)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #2d5399, #6bb8ff)',
              boxShadow: '0 0 14px #6bb8ff',
            }}
          />
        </div>

        <div
          className="font-mono"
          style={{
            marginTop: '0.75rem',
            fontSize: '0.62rem',
            letterSpacing: '0.18em',
            color: '#98b4db',
          }}
        >
          {worldConfig.brand.fullName}
        </div>
      </div>
    </div>
  );
}
