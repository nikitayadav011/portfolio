import { useEffect, useState } from 'react';
import { worldConfig } from '../../data/worldConfig';

interface EntranceCurtainProps {
  reducedMotion: boolean;
}

/**
 * Swift diagnostic boot sequence (~780ms) inspired by experimental HUD interfaces.
 * Dissolves immediately after mount without trapping visitors.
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

    const fadeTimer = window.setTimeout(() => setPhase('fading'), 500);
    const removeTimer = window.setTimeout(() => setPhase('gone'), 1020);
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
        background: '#050506',
        opacity: phase === 'fading' ? 0 : 1,
        pointerEvents: 'none',
        transition: 'opacity 0.52s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <div style={{ width: 'min(360px, 84vw)', textAlign: 'left' }}>
        <div
          className="font-mono"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.68rem',
            letterSpacing: '0.2em',
            color: '#d7ff00',
            marginBottom: '0.6rem',
          }}
        >
          <span>SYS.BOOT // {worldConfig.brand.monogram}</span>
          <span>{String(progress).padStart(3, '0')}%</span>
        </div>

        <div
          style={{
            height: 2,
            width: '100%',
            background: 'rgba(255,255,255,0.12)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${progress}%`,
              background: '#d7ff00',
            }}
          />
        </div>

        <div
          className="font-mono"
          style={{
            marginTop: '0.65rem',
            fontSize: '0.62rem',
            letterSpacing: '0.16em',
            color: '#9ba0a6',
          }}
        >
          {worldConfig.brand.hudLocationTag}
        </div>
      </div>
    </div>
  );
}
