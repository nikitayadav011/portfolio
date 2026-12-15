import { useEffect, useRef } from 'react';

interface TechnicalBackdropProps {
  scrollProgressRef: React.MutableRefObject<number>;
  reducedMotion: boolean;
}

interface DataNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number;
  hue: 'cyan' | 'violet' | 'slate';
  pulsePhase: number;
}

interface CodeFragment {
  text: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  depth: number;
  alpha: number;
  accent: boolean;
}

interface PulseBar {
  xRatio: number;
  heightRatio: number;
  phase: number;
  speed: number;
}

const CODE_SNIPPETS: readonly string[] = [
  'def build_pipeline(ctx):',
  'import numpy as np',
  'class NeuralGraph:',
  'const world = initThree()',
  'await xr.session.update()',
  'model.eval() # inference',
  'df.groupby("signal").mean()',
  'from transformers import AutoModel',
  'spatial.anchor.sync(pose)',
  'type Vector3 = [number, number, number]',
  'pipeline.fit_transform(features)',
  'git push origin main',
  'res.status(200).json({ ok: true })',
  'matrix = projection * view',
  'lambda state: state.evolve()',
];

export function TechnicalBackdrop({ scrollProgressRef, reducedMotion }: TechnicalBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let isMobile = width < 768;
    let dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      isMobile = width < 768;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const nodeCount = isMobile ? 16 : 30;
    const snippetCount = isMobile ? 7 : 13;

    const nodes: DataNode[] = Array.from({ length: nodeCount }, (_, index) => {
      const palette: ('cyan' | 'violet' | 'slate')[] = ['cyan', 'violet', 'slate'];
      return {
        x: ((index * 137.5) % 100) / 100 * width,
        y: ((index * 79.3) % 100) / 100 * height,
        vx: (index % 2 === 0 ? 1 : -1) * (0.09 + (index % 5) * 0.025),
        vy: (index % 3 === 0 ? -1 : 1) * (0.06 + (index % 4) * 0.02),
        radius: 1.4 + (index % 3) * 0.75,
        depth: 0.45 + (index % 5) * 0.14,
        hue: palette[index % 3],
        pulsePhase: index * 0.85,
      };
    });

    const fragments: CodeFragment[] = CODE_SNIPPETS.slice(0, snippetCount).map((text, index) => ({
      text,
      x: ((index * 193 + 47) % 88) / 100 * width + width * 0.04,
      y: ((index * 119 + 29) % 86) / 100 * height + height * 0.06,
      vx: (index % 2 === 0 ? -1 : 1) * (0.06 + (index % 3) * 0.03),
      vy: -0.05 - (index % 4) * 0.015,
      depth: 0.4 + (index % 4) * 0.18,
      alpha: isMobile ? 0.11 : 0.15 + (index % 3) * 0.03,
      accent: index % 3 === 0,
    }));

    const bars: PulseBar[] = Array.from({ length: isMobile ? 14 : 26 }, (_, i) => ({
      xRatio: 0.62 + i * (isMobile ? 0.024 : 0.013),
      heightRatio: 0.02 + ((i * 37) % 10) * 0.005,
      phase: i * 0.52,
      speed: 1.1 + (i % 4) * 0.3,
    }));

    let pointerX = 0;
    let pointerY = 0;
    let rafId = 0;
    let resizeRaf = 0;
    let lastDrawTime = 0;

    const handlePointerMove = (event: PointerEvent) => {
      if (isMobile) return;
      pointerX = (event.clientX / Math.max(1, width) - 0.5) * 2;
      pointerY = (event.clientY / Math.max(1, height) - 0.5) * 2;
    };

    const handleResize = () => {
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(resize);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('resize', handleResize);

    const drawFrame = (timeMs: number) => {
      const t = timeMs * 0.001;
      const minDelta = isMobile ? 32 : 16;
      if (!reducedMotion && timeMs - lastDrawTime < minDelta) {
        rafId = window.requestAnimationFrame(drawFrame);
        return;
      }
      lastDrawTime = timeMs;

      ctx.clearRect(0, 0, width, height);

      const scrollOffset = scrollProgressRef.current * (isMobile ? 160 : 280);
      const px = pointerX * 14;
      const py = pointerY * 10;

      // Subtle architectural blueprint grid
      const gridStep = isMobile ? 84 : 112;
      const gridShiftY = -(scrollOffset * 0.18) % gridStep;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.045)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let gx = (width % gridStep) * 0.5; gx < width; gx += gridStep) {
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
      }
      for (let gy = gridShiftY; gy < height; gy += gridStep) {
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
      }
      ctx.stroke();

      // Move and wrap neural network nodes
      const maxLinkDistance = isMobile ? 120 : 168;
      const positions = nodes.map((node) => {
        if (!reducedMotion) {
          node.x += node.vx;
          node.y += node.vy;
          if (node.x < -30) node.x = width + 30;
          if (node.x > width + 30) node.x = -30;
          if (node.y < -30) node.y = height + 30;
          if (node.y > height + 30) node.y = -30;
        }
        const drawY = ((node.y - scrollOffset * node.depth) % (height + 80) + (height + 80)) % (height + 80) - 40;
        const drawX = node.x + px * (node.depth - 0.5);
        const finalY = drawY + py * (node.depth - 0.5);
        return { x: drawX, y: finalY, node };
      });

      // Draw neural network links
      for (let i = 0; i < positions.length; i += 1) {
        const a = positions[i];
        for (let j = i + 1; j < positions.length; j += 1) {
          const b = positions[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxLinkDistance) {
            const strength = 1 - dist / maxLinkDistance;
            const useViolet = (i + j) % 4 === 0;
            ctx.strokeStyle = useViolet
              ? `rgba(139, 92, 246, ${(strength * 0.14).toFixed(3)})`
              : `rgba(34, 211, 238, ${(strength * 0.16).toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            if (!reducedMotion && (i + j) % 7 === 0 && strength > 0.35) {
              const pulseRatio = (t * 0.35 + (i * 0.19)) % 1;
              const signalX = a.x + dx * pulseRatio;
              const signalY = a.y + dy * pulseRatio;
              ctx.fillStyle = useViolet ? 'rgba(167, 139, 250, 0.45)' : 'rgba(34, 211, 238, 0.5)';
              ctx.beginPath();
              ctx.arc(signalX, signalY, 1.35, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      // Draw nodes
      for (const item of positions) {
        const pulse = reducedMotion ? 1 : 0.72 + Math.sin(t * 1.8 + item.node.pulsePhase) * 0.28;
        ctx.fillStyle =
          item.node.hue === 'cyan'
            ? `rgba(34, 211, 238, ${(0.34 * pulse).toFixed(3)})`
            : item.node.hue === 'violet'
              ? `rgba(139, 92, 246, ${(0.32 * pulse).toFixed(3)})`
              : `rgba(148, 163, 184, ${(0.22 * pulse).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(item.x, item.y, item.node.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw drifting programming & Python fragments
      ctx.font = `${isMobile ? 10 : 11}px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace`;
      ctx.textBaseline = 'middle';
      for (const fragment of fragments) {
        if (!reducedMotion) {
          fragment.x += fragment.vx;
          fragment.y += fragment.vy;
          if (fragment.x < -220) fragment.x = width + 40;
          if (fragment.x > width + 220) fragment.x = -180;
          if (fragment.y < -40) fragment.y = height + 40;
          if (fragment.y > height + 40) fragment.y = -40;
        }
        const fx = fragment.x + px * (fragment.depth * 0.7);
        const fy =
          ((fragment.y - scrollOffset * fragment.depth * 0.55) % (height + 90) + (height + 90)) %
            (height + 90) -
          45;
        ctx.fillStyle = fragment.accent
          ? `rgba(34, 211, 238, ${fragment.alpha.toFixed(3)})`
          : `rgba(148, 163, 184, ${(fragment.alpha * 0.85).toFixed(3)})`;
        ctx.fillText(fragment.text, fx, fy);
      }

      // Subtle bottom-right telemetry / data waveform bars
      const baseY = height - (isMobile ? 20 : 30);
      for (const bar of bars) {
        const bx = bar.xRatio * width;
        if (bx > width - 20) continue;
        const osc = reducedMotion ? 0.65 : 0.45 + 0.55 * Math.abs(Math.sin(t * bar.speed + bar.phase));
        const bh = Math.max(4, height * bar.heightRatio * osc);
        ctx.fillStyle = 'rgba(34, 211, 238, 0.14)';
        ctx.fillRect(bx, baseY - bh, 2, bh);
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    if (reducedMotion) {
      drawFrame(0);
    } else {
      rafId = window.requestAnimationFrame(drawFrame);
    }

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [reducedMotion, scrollProgressRef]);

  return (
    <canvas
      ref={canvasRef}
      className="tech-backdrop-canvas"
      aria-hidden="true"
    />
  );
}
