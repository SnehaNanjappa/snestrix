import React, { useEffect, useRef } from 'react';

/**
 * Lightweight, 60fps 3D perspective particle & orbital network canvas
 * tuned for the bright Pearl-Ice, Deep Navy, and Cyan Snestrix palette.
 */
export function Hero3DCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId;
    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const points = [];
    const total = 84;
    for (let i = 0; i < total; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / total);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = i % 3 === 0 ? 185 : 225;
      points.push({
        x: radius * Math.sin(phi) * Math.cos(theta),
        y: radius * Math.sin(phi) * Math.sin(theta),
        z: radius * Math.cos(phi),
        color: i % 3 === 0 ? '#06B6D4' : i % 3 === 1 ? '#0B2B5C' : '#2563EB',
        size: i % 4 === 0 ? 2.9 : 2.0,
      });
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? rect.width : window.innerWidth;
      height = rect ? rect.height : 620;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 0.7;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.7;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let angleY = 0;
    let angleX = 0.25;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      if (!prefersReducedMotion) {
        angleY += 0.003;
      }

      const rotY = angleY + mouseX;
      const rotX = angleX + mouseY * 0.5;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const cx = width >= 1024 ? width * 0.74 : width * 0.5;
      const cy = height * 0.48;
      const fov = 560;

      const projected = points.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const scale = fov / (fov + z2 + 220);
        return {
          sx: cx + x1 * scale,
          sy: cy + y2 * scale,
          scale,
          z: z2,
          color: p.color,
          size: p.size,
        };
      });

      ctx.lineWidth = 0.85;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        if (a.z > 90) continue;
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          if (b.z > 90) continue;
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const distSq = dx * dx + dy * dy;
          if (distSq < 5400) {
            const alpha = (1 - distSq / 5400) * 0.16;
            ctx.strokeStyle = `rgba(11, 43, 92, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      for (const pt of projected) {
        const alpha = Math.max(0.18, Math.min(0.72, (280 - pt.z) / 420));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = pt.color;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, pt.size * pt.scale * 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-75"
    />
  );
}
