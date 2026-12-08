import { useEffect, useRef, useState } from 'react';
import { createUniverseScene } from './universeScene';

interface UniverseCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  activeSkillId: string | null;
  enterImpulseRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

export function UniverseCanvas({
  scrollProgressRef,
  activeSkillId,
  enterImpulseRef,
  reducedMotion,
}: UniverseCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeSkillRef = useRef<string | null>(activeSkillId);
  const reducedMotionRef = useRef<boolean>(reducedMotion);
  const pointerRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, yaw: 0, pitch: 0 });

  const [webglFallback, setWebglFallback] = useState(false);
  const [modelMode, setModelMode] = useState<'abstract' | 'custom-glb'>('abstract');

  useEffect(() => {
    activeSkillRef.current = activeSkillId;
  }, [activeSkillId]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let controller: ReturnType<typeof createUniverseScene> | null = null;
    try {
      const isMobile = window.innerWidth < 768;
      controller = createUniverseScene(container, isMobile, (mode) => setModelMode(mode));
    } catch {
      setWebglFallback(true);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);

      if (dragRef.current.active) {
        const dx = e.clientX - dragRef.current.lastX;
        const dy = e.clientY - dragRef.current.lastY;
        dragRef.current.yaw += dx * 0.008;
        dragRef.current.pitch = Math.max(-0.85, Math.min(0.85, dragRef.current.pitch + dy * 0.006));
        dragRef.current.lastX = e.clientX;
        dragRef.current.lastY = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, input, textarea, [role="button"]')) return;
      dragRef.current.active = true;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
    };

    const onPointerUp = () => {
      dragRef.current.active = false;
    };

    const onResize = () => {
      if (!container || !controller) return;
      controller.resize(container.clientWidth, container.clientHeight);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('resize', onResize);

    const tick = (now: number) => {
      const elapsed = (now - startTime) * 0.001;
      enterImpulseRef.current *= 0.92;
      controller?.update(
        elapsed,
        scrollProgressRef.current,
        pointerRef.current.x,
        pointerRef.current.y,
        dragRef.current.yaw,
        dragRef.current.pitch,
        activeSkillRef.current,
        enterImpulseRef.current,
        reducedMotionRef.current
      );
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      controller?.dispose();
    };
  }, [enterImpulseRef, scrollProgressRef]);

  return (
    <div
      aria-hidden="true"
      data-model-mode={modelMode}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    >
      {webglFallback ? (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 35%, rgba(215, 255, 0, 0.08), rgba(10, 11, 13, 0.98) 62%, #050506 100%)',
          }}
        />
      ) : (
        <div ref={containerRef} style={{ width: '100%', height: '100%' }} />
      )}
    </div>
  );
}
