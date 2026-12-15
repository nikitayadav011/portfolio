import { useEffect, useState } from 'react';
import { worldConfig } from '../../data/worldConfig';

interface EntranceCurtainProps {
  reducedMotion: boolean;
}

/**
 * Brief (~950ms) technical intro curtain introducing NIKKSS / Nikita Yadav
 * before lifting cleanly into the Hero 3D environment.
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
        background: '#070809',
        transform: phase === 'fading' ? 'translateY(-100%)' : 'translateY(0)',
        pointerEvents: 'none',
        transition: 'transform 0.56s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <div style={{ width: 'min(440px, 86vw)' }}>
        <div
          className="font-mono"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.68rem',
            letterSpacing: '0.2em',
            color: '#ccff00',
            marginBottom: '0.7rem',
          }}
        >
          <span>INIT // {worldConfig.brand.monogram}</span>
          <span>{String(progress).padStart(3, '0')}%</span>
        </div>

        <div
          className="font-display"
          style={{
            fontSize: 'clamp(1.75rem, 5vw, 2.9rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: '#f2efe9',
            lineHeight: 1,
            marginBottom: '1rem',
          }}
        >
          NIKITA YADAV
        </div>

        <div
          style={{
            height: 2,
            width: '100%',
            background: 'rgba(242,239,233,0.12)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              background: '#ccff00',
            }}
          />
        </div>

        <div
          className="font-mono"
          style={{
            marginTop: '0.75rem',
            fontSize: '0.62rem',
            letterSpacing: '0.16em',
            color: '#93969c',
          }}
        >
          {worldConfig.brand.heroIntro.toUpperCase()}
        </div>
      </div>
    </div>
  );
}
