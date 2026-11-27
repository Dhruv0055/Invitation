import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Subtle ambient paper atmosphere:
 * 1. Slow-drifting warm sunlit/candlelight wash across the ivory cotton paper.
 * 2. Minimal, low-opacity antique-gold dust motes drifting gently in a lightweight canvas.
 */
export default function AmbientPaperBackground() {
  const canvasRef = useRef(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const moteCount = width < 640 ? 14 : 22;
    const motes = Array.from({ length: moteCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 0.7 + Math.random() * 1.5,
      speedY: -(0.08 + Math.random() * 0.18),
      speedX: (Math.random() - 0.5) * 0.14,
      baseAlpha: 0.14 + Math.random() * 0.22,
      phase: Math.random() * Math.PI * 2,
      phaseSpeed: 0.008 + Math.random() * 0.012,
      isRose: Math.random() > 0.75,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < motes.length; i += 1) {
        const m = motes[i];
        m.y += m.speedY;
        m.x += m.speedX + Math.sin(m.phase) * 0.06;
        m.phase += m.phaseSpeed;

        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -10) m.x = width + 10;
        if (m.x > width + 10) m.x = -10;

        const alpha = m.baseAlpha * (0.65 + 0.35 * Math.sin(m.phase));
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
        ctx.fillStyle = m.isRose
          ? `rgba(201, 152, 152, ${alpha.toFixed(3)})`
          : `rgba(180, 150, 101, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Slow-breathing warm sunlit/candlelight wash */}
      <div className="ambient-light-wash absolute -inset-[15%]" />

      {/* Delicate floating gold-leaf dust motes */}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
        />
      )}
    </div>
  );
}
