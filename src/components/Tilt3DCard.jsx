import React, { useEffect, useRef, useState } from 'react';

/**
 * High-performance CSS 3D tilt & cursor-spotlight card for light & dark surfaces.
 */
export function Tilt3DCard({
  children,
  className = '',
  intensity = 8,
  spotlightColor = 'rgba(6, 182, 212, 0.14)',
  autoAnimateOnTouch = false,
}) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const [autoAnimating, setAutoAnimating] = useState(false);

  useEffect(() => {
    const card = cardRef.current;
    const hasCoarsePointer =
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(max-width: 768px)').matches;

    if (
      !autoAnimateOnTouch ||
      !card ||
      !hasCoarsePointer ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    ) {
      return;
    }

    let animationTimer;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setAutoAnimating(true);
            window.clearTimeout(animationTimer);
            animationTimer = window.setTimeout(() => setAutoAnimating(false), 1500);
          }
        });
      },
      { threshold: 0.35, rootMargin: '80px 0px' }
    );

    observer.observe(card);
    return () => {
      observer.disconnect();
      window.clearTimeout(animationTimer);
    };
  }, [autoAnimateOnTouch]);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * intensity * 2;
    const rotateX = (0.5 - py) * intensity * 2;

    setTransform(
      `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) scale3d(1.015, 1.015, 1.015)`
    );
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)');
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: autoAnimating ? undefined : transform,
        transition: glare.opacity ? 'transform 120ms ease-out' : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
        willChange: 'transform',
      }}
      className={`relative preserve-3d ${autoAnimating ? 'animate-portrait-on-scroll' : ''} ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-10"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(420px circle at ${glare.x}% ${glare.y}%, ${spotlightColor}, transparent 60%)`,
        }}
      />
      {children}
    </div>
  );
}
