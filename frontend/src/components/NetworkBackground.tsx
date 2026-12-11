import { useEffect, useRef } from 'react';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  radius: number;
}

export default function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Densité augmentée tout en restant élégante et fluide (max 60 points)
    const nodeCount = Math.min(60, Math.floor((width * height) / 24000));
    const maxDist = 175;
    const maxDistSq = maxDist * maxDist;

    // Rayon et force de répulsion autour du curseur
    const repelRadius = 135;
    const repelRadiusSq = repelRadius * repelRadius;

    const nodes: Node[] = Array.from({ length: nodeCount }, () => {
      const baseVx = (Math.random() - 0.5) * 0.5;
      const baseVy = (Math.random() - 0.5) * 0.5;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: baseVx,
        vy: baseVy,
        baseVx,
        baseVy,
        radius: Math.random() * 1.5 + 1.6,
      };
    });

    const mouse = { x: -9999, y: -9999 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    let resizeTimeout: number;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }, 150);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const hasMouse = mouse.x > -1000;

      // Mise à jour des positions et répulsion au curseur
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        if (hasMouse) {
          const dx = n.x - mouse.x;
          const dy = n.y - mouse.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < repelRadiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = ((repelRadius - dist) / repelRadius) * 0.9;
            const invDist = 1 / dist;
            n.vx += dx * invDist * force;
            n.vy += dy * invDist * force;
          }
        }

        // Retour progressif vers la vitesse de flottement initiale
        n.vx += (n.baseVx - n.vx) * 0.04;
        n.vy += (n.baseVy - n.vy) * 0.04;

        n.x += n.vx;
        n.y += n.vy;

        // Rebond propre sur les bords de l'écran
        if (n.x < 0) {
          n.x = 0;
          n.vx *= -1;
          n.baseVx *= -1;
        } else if (n.x > width) {
          n.x = width;
          n.vx *= -1;
          n.baseVx *= -1;
        }

        if (n.y < 0) {
          n.y = 0;
          n.vy *= -1;
          n.baseVy *= -1;
        } else if (n.y > height) {
          n.y = height;
          n.vy *= -1;
          n.baseVy *= -1;
        }

        // Dessin du point violet
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(124, 58, 237, 0.38)';
        ctx.fill();
      }

      // Dessin des traits entre les points proches
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const alpha = (1 - Math.sqrt(distSq) / maxDist) * 0.25;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(124, 58, 237, ${alpha})`;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(resizeTimeout);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}