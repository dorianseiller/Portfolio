import { useEffect, useRef } from 'react';

interface Particle {
  baseX: number;
  baseY: number;
  baseZ: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  char: 0 | 1;
  size: number;
  phase: number;
}

interface ParticleBackgroundProps {
  text?: string;
  scatterOnStart?: boolean;
}

export default function ParticleBackground({
  text = 'Dorian',
  scatterOnStart = false,
}: ParticleBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Si scatterOnStart est actif, les particules attendent le premier coup de souris
    let isAssembled = !scatterOnStart;

    const createGlyphSprite = (char: string, color: string) => {
      const sprite = document.createElement('canvas');
      sprite.width = 36;
      sprite.height = 36;
      const sCtx = sprite.getContext('2d');
      if (sCtx) {
        sCtx.font = '800 28px monospace';
        sCtx.fillStyle = color;
        sCtx.textAlign = 'center';
        sCtx.textBaseline = 'middle';
        sCtx.fillText(char, 18, 18);
      }
      return sprite;
    };

    const sprites = {
      front0: createGlyphSprite('0', '#7c3aed'),
      front1: createGlyphSprite('1', '#7c3aed'),
      back0: createGlyphSprite('0', '#a78bfa'),
      back1: createGlyphSprite('1', '#a78bfa'),
    };

    const mouse = { x: -9999, y: -9999, targetRotX: 0, targetRotY: 0, rotX: 0, rotY: 0 };

    const initParticles = () => {
      particles = [];
      const offscreen = document.createElement('canvas');
      const offCtx = offscreen.getContext('2d');
      if (!offCtx) return;

      offscreen.width = width;
      offscreen.height = height;

      const fontSize = Math.min(width * 0.25, 270);
      offCtx.fillStyle = '#000';
      offCtx.font = `900 ${fontSize}px system-ui, -apple-system, sans-serif`;
      offCtx.textAlign = 'center';
      offCtx.textBaseline = 'middle';
      offCtx.fillText(text, width / 2, height / 2);

      const imageData = offCtx.getImageData(0, 0, width, height).data;
      const step = width < 768 ? 12 : 14;

      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const alpha = imageData[(y * width + x) * 4 + 3];
          if (alpha > 128) {
            for (let d = 0; d < 2; d++) {
              const bx = x - width / 2 + (Math.random() - 0.5) * 4;
              const by = y - height / 2 + (Math.random() - 0.5) * 4;
              const bz = (d === 0 ? -16 : 16) + (Math.random() - 0.5) * 10;

              // Si non assemblé : position éparpillée aléatoire dans tout l'écran et en profondeur
              const startX = isAssembled ? bx : (Math.random() - 0.5) * width * 1.4;
              const startY = isAssembled ? by : (Math.random() - 0.5) * height * 1.4;
              const startZ = isAssembled ? bz : (Math.random() - 0.5) * 600;

              particles.push({
                baseX: bx,
                baseY: by,
                baseZ: bz,
                x: startX,
                y: startY,
                z: startZ,
                vx: 0,
                vy: 0,
                vz: 0,
                char: Math.random() > 0.5 ? 1 : 0,
                size: Math.random() * 5 + 17,
                phase: Math.random() * Math.PI * 2,
              });
            }
          }
        }
      }
    };

    initParticles();

    let resizeTimeout: number;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        initParticles();
      }, 150);
    };

    const handleMouseMove = (e: MouseEvent) => {
      // Déclenche l'explosion inversée au tout premier mouvement de souris
      if (!isAssembled) {
        isAssembled = true;
      }

      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.targetRotY = (e.clientX / width - 0.5) * 0.32;
      mouse.targetRotX = -(e.clientY / height - 0.5) * 0.22;
    };

    const handleMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
      mouse.targetRotX = 0;
      mouse.targetRotY = 0;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    let time = 0;
    const fov = 700;
    const repelRadius = 85;
    const repelRadiusSq = repelRadius * repelRadius;

    const render = () => {
      time += 0.01;
      ctx.clearRect(0, 0, width, height);

      const autoY = Math.sin(time * 0.5) * 0.06;
      const autoX = Math.cos(time * 0.4) * 0.03;
      mouse.rotY += (mouse.targetRotY + autoY - mouse.rotY) * 0.04;
      mouse.rotX += (mouse.targetRotX + autoX - mouse.rotX) * 0.04;

      const cosY = Math.cos(mouse.rotY);
      const sinY = Math.sin(mouse.rotY);
      const cosX = Math.cos(mouse.rotX);
      const sinX = Math.sin(mouse.rotX);

      const halfW = width / 2;
      const halfH = height / 2;
      const hasMouse = mouse.x > -1000 && isAssembled;

      for (let i = 0, len = particles.length; i < len; i++) {
        const p = particles[i];

        if (isAssembled) {
          // Convergence vers le prénom ("explosion inversée") + ondulation douce
          const waveX = Math.sin(time + p.baseY * 0.012 + p.phase) * 1.1;
          const waveY = Math.cos(time + p.baseX * 0.012 + p.phase) * 1.1;
          const waveZ = Math.sin(time * 0.8 + p.phase) * 2.2;

          p.vx = (p.vx + (p.baseX + waveX - p.x) * 0.065) * 0.84;
          p.vy = (p.vy + (p.baseY + waveY - p.y) * 0.065) * 0.84;
          p.vz = (p.vz + (p.baseZ + waveZ - p.z) * 0.065) * 0.84;

          p.x += p.vx;
          p.y += p.vy;
          p.z += p.vz;
        } else {
          // Flottement lent tant que la souris n'a pas encore bougé
          p.x += Math.sin(time * 0.7 + p.phase) * 0.25;
          p.y += Math.cos(time * 0.7 + p.phase) * 0.25;
        }

        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;

        const scale = fov / (fov + z2);
        if (scale <= 0) continue;

        const screenX = halfW + x1 * scale;
        const screenY = halfH + y2 * scale;

        if (hasMouse) {
          const dx = screenX - mouse.x;
          const dy = screenY - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < repelRadiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = ((repelRadius - dist) / repelRadius) * 1.8;
            const invDist = 1 / dist;
            p.vx += dx * invDist * force;
            p.vy += dy * invDist * force;
          }
        }

        if (Math.random() < 0.002) {
          p.char = p.char === 0 ? 1 : 0;
        }

        const sprite =
          z2 < 0
            ? p.char === 0
              ? sprites.front0
              : sprites.front1
            : p.char === 0
              ? sprites.back0
              : sprites.back1;

        const drawSize = p.size * scale;
        ctx.drawImage(sprite, screenX - drawSize * 0.5, screenY - drawSize * 0.5, drawSize, drawSize);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      clearTimeout(resizeTimeout);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [text, scatterOnStart]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        pointerEvents: 'none',
        willChange: 'transform',
      }}
    />
  );
}