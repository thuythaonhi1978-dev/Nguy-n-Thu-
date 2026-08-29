import React, { useEffect, useRef } from 'react';

interface FireworksCanvasProps {
  mode: 'celebrate' | 'burst' | 'idle';
  triggerCount?: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  size: number;
  decay: number;
  gravity: number;
  shape: 'circle' | 'rect' | 'star';
  rotation: number;
  vRot: number;
}

const PALETTES = [
  ['#10B981', '#34D399', '#6EE7B7', '#059669'], // Emerald / Nature
  ['#3B82F6', '#60A5FA', '#93C5FD', '#2563EB'], // Blue
  ['#8B5CF6', '#A78BFA', '#C4B5FD', '#7C3AED'], // Purple
  ['#F59E0B', '#FBBF24', '#FCD34D', '#D97706'], // Amber / Gold
  ['#EC4899', '#F472B6', '#FBCFE8', '#DB2777'], // Rose
];

export const FireworksCanvas: React.FC<FireworksCanvasProps> = ({ mode, triggerCount = 0 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  const addBurst = (originX: number, originY: number, count = 40, isGrand = false) => {
    const palette = PALETTES[Math.floor(Math.random() * PALETTES.length)];
    const shapes: ('circle' | 'rect' | 'star')[] = ['circle', 'rect', 'star'];

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = isGrand ? Math.random() * 8 + 3 : Math.random() * 5 + 2;
      particlesRef.current.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isGrand ? 2 : 1),
        color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 1,
        size: isGrand ? Math.random() * 6 + 3 : Math.random() * 4 + 2,
        decay: Math.random() * 0.015 + 0.008,
        gravity: 0.12,
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.2,
      });
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement?.clientHeight || window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    let grandFireworkTimer: NodeJS.Timeout | null = null;

    if (mode === 'celebrate') {
      // Grand show: repeatedly fire rockets from random positions
      const launchGrandFireworks = () => {
        const x = Math.random() * (width * 0.8) + width * 0.1;
        const y = Math.random() * (height * 0.5) + height * 0.1;
        addBurst(x, y, 65, true);
      };

      launchGrandFireworks();
      launchGrandFireworks();
      grandFireworkTimer = setInterval(launchGrandFireworks, 650);
    } else if (mode === 'burst') {
      // Quick celebratory burst around top center
      addBurst(width * 0.5, height * 0.35, 45, false);
      addBurst(width * 0.3, height * 0.3, 30, false);
      addBurst(width * 0.7, height * 0.3, 30, false);
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.98;
        p.vy *= 0.98;
        p.alpha -= p.decay;
        p.rotation += p.vRot;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'rect') {
          ctx.fillRect(-p.size, -p.size / 2, p.size * 2, p.size);
        } else {
          // 4-pointed star
          ctx.beginPath();
          for (let s = 0; s < 4; s++) {
            ctx.lineTo(Math.cos((s * Math.PI) / 2) * p.size, Math.sin((s * Math.PI) / 2) * p.size);
            ctx.lineTo(
              Math.cos((s * Math.PI) / 2 + Math.PI / 4) * (p.size * 0.4),
              Math.sin((s * Math.PI) / 2 + Math.PI / 4) * (p.size * 0.4)
            );
          }
          ctx.closePath();
          ctx.fill();
        }

        ctx.restore();
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (grandFireworkTimer) clearInterval(grandFireworkTimer);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, [mode, triggerCount]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-40 h-full w-full"
      style={{ mixBlendMode: 'screen' }}
    />
  );
};
