import { useEffect, useRef, useState } from 'react';
import { createUniverseScene, type UniverseController } from './universeScene';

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
  const hostRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<UniverseController | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef({ yaw: 0, pitch: 0 });
  const activeSkillRef = useRef<string | null>(activeSkillId);
  const reducedMotionRef = useRef(reducedMotion);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    activeSkillRef.current = activeSkillId;
  }, [activeSkillId]);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    let controller: UniverseController;
    try {
      controller = createUniverseScene(container, isMobile);
    } catch {
      setWebglUnavailable(true);
      return;
    }
    controllerRef.current = controller;

    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let resizeRaf = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = -(e.clientY / Math.max(1, window.innerHeight)) * 2 + 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;

      if (dragging && !isMobile) {
        dragRef.current.yaw += (e.clientX - lastX) * 0.003;
        dragRef.current.pitch = Math.max(
          -0.25,
          Math.min(0.25, dragRef.current.pitch + (e.clientY - lastY) * 0.002)
        );
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (isMobile) return;
      const target = e.target as HTMLElement | null;
      if (target && target.closest('button, a, input, textarea, select, [role="button"]')) {
        return;
      }
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const handlePointerUp = () => {
      dragging = false;
    };

    const handleResize = () => {
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(() => {
        controller.resize(window.innerWidth, window.innerHeight);
      });
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointercancel', handlePointerUp, { passive: true });
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const startTime = performance.now();

    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate);
      const elapsed = (now - startTime) * 0.001;
      enterImpulseRef.current *= 0.92;
      if (enterImpulseRef.current < 0.001) enterImpulseRef.current = 0;

      controller.update(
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
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      window.removeEventListener('resize', handleResize);
      controller.dispose();
      controllerRef.current = null;
    };
  }, [enterImpulseRef, scrollProgressRef]);

  if (webglUnavailable) {
    return (
      <div
        className="universe-canvas-host"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(circle at 68% 34%, rgba(34, 211, 238, 0.16), rgba(139, 92, 246, 0.1) 36%, #030614 78%)',
        }}
      />
    );
  }

  return <div ref={hostRef} className="universe-canvas-host" aria-hidden="true" />;
}
