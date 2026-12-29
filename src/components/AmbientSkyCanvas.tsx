import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  speed: number;
  phase: number;
  twinkleRate: number;
  color: string;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotSpeed: number;
  swayPhase: number;
  alpha: number;
}

interface FireworkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  trail: { x: number; y: number }[];
}

interface FireworkRocket {
  x: number;
  y: number;
  vy: number;
  targetY: number;
  color: string;
}

interface AmbientSkyCanvasProps {
  fireworkTrigger: number;
  intensity?: 'calm' | 'celebration';
  enableFireworks?: boolean;
}

const STAR_COLORS = ['#FFF5EB', '#E7CE9D', '#D6B477', '#F2CBD9'];
const FIREWORK_PALETTES = [
  ['#FFF5EB', '#D6B477', '#E7CE9D'],
  ['#FFF5EB', '#D98AAB', '#D6B477'],
  ['#F7E3BE', '#D6B477', '#B98C4B'],
  ['#F5D2E0', '#D98AAB', '#FFF5EB'],
];

export function AmbientSkyCanvas({
  fireworkTrigger,
  intensity = 'calm',
  enableFireworks = true,
}: AmbientSkyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rocketsRef = useRef<FireworkRocket[]>([]);
  const particlesRef = useRef<FireworkParticle[]>([]);
  const spawnBurstRef = useRef<((x?: number, y?: number) => void) | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const isMobile = width < 768;
    const starCount = isMobile ? 70 : 120;
    const petalCount = isMobile ? 9 : 16;

    const stars: Star[] = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + 0.4,
      alpha: Math.random() * 0.6 + 0.2,
      speed: Math.random() * 0.08 + 0.02,
      phase: Math.random() * Math.PI * 2,
      twinkleRate: Math.random() * 0.015 + 0.004,
      color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
    }));

    const petals: Petal[] = Array.from({ length: petalCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 5 + 3.5,
      speedY: Math.random() * 0.35 + 0.22,
      speedX: Math.random() * 0.25 - 0.125,
      rotation: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.018,
      swayPhase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.3 + 0.14,
    }));

    const explode = (cx: number, cy: number) => {
      const palette = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
      const count = isMobile ? 38 : 62;

      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.18;
        const speed = Math.random() * 2.8 + 0.9;
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: Math.random() * 0.01 + 0.007,
          size: Math.random() * 1.8 + 0.9,
          color: palette[Math.floor(Math.random() * palette.length)],
          trail: [],
        });
      }
      // delicate inner ring
      for (let i = 0; i < 16; i += 1) {
        const angle = (Math.PI * 2 * i) / 16;
        const speed = 1.0 + Math.random() * 0.35;
        particlesRef.current.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 0.9,
          decay: 0.012,
          size: 1.2,
          color: '#FFF5EB',
          trail: [],
        });
      }
    };

    const launchRocket = (customX?: number, customY?: number) => {
      if (prefersReduced || !enableFireworks) return;
      const startX = customX ?? width * (0.18 + Math.random() * 0.64);
      const targetY = customY ?? height * (0.14 + Math.random() * 0.3);
      rocketsRef.current.push({
        x: startX,
        y: height + 10,
        vy: -(5.8 + Math.random() * 2.2),
        targetY,
        color: '#D6B477',
      });
    };

    spawnBurstRef.current = (x?: number, y?: number) => {
      launchRocket(x, y);
    };

    let autoFireTimer: number | null = null;
    if (enableFireworks && !prefersReduced) {
      const intervalMs = intensity === 'celebration' ? 2800 : 6200;
      autoFireTimer = window.setInterval(() => {
        if (document.hidden) return;
        launchRocket();
      }, intervalMs);
    }

    let rafId = 0;
    let time = 0;

    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      // Draw drifting stars
      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        if (!prefersReduced) {
          s.y -= s.speed;
          if (s.y < -4) {
            s.y = height + 4;
            s.x = Math.random() * width;
          }
        }
        const twinkle = 0.55 + 0.45 * Math.sin(s.phase + time * s.twinkleRate);
        const alpha = s.alpha * twinkle;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.globalAlpha = alpha;
        ctx.fill();

        if (s.radius > 1.35) {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.radius * 2.6, 0, Math.PI * 2);
          ctx.fillStyle = s.color;
          ctx.globalAlpha = alpha * 0.14;
          ctx.fill();
        }
      }

      // Draw soft rose petals
      for (let i = 0; i < petals.length; i += 1) {
        const p = petals[i];
        if (!prefersReduced) {
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(p.swayPhase + time * 0.012) * 0.28;
          p.rotation += p.rotSpeed;

          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = i % 3 === 0 ? '#D6B477' : '#D98AAB';
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.46, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Draw firework rockets
      ctx.globalAlpha = 1;
      for (let i = rocketsRef.current.length - 1; i >= 0; i -= 1) {
        const r = rocketsRef.current[i];
        r.y += r.vy;
        r.vy *= 0.992;

        ctx.beginPath();
        ctx.arc(r.x, r.y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = '#FFF5EB';
        ctx.globalAlpha = 0.85;
        ctx.fill();

        const grad = ctx.createLinearGradient(r.x, r.y, r.x, r.y + 28);
        grad.addColorStop(0, 'rgba(214, 180, 119, 0.7)');
        grad.addColorStop(1, 'rgba(214, 180, 119, 0)');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(r.x, r.y);
        ctx.lineTo(r.x, r.y + 28);
        ctx.stroke();

        if (r.y <= r.targetY || r.vy >= -0.8) {
          explode(r.x, r.y);
          rocketsRef.current.splice(i, 1);
        }
      }

      // Draw firework bursts
      for (let i = particlesRef.current.length - 1; i >= 0; i -= 1) {
        const pt = particlesRef.current[i];
        pt.trail.push({ x: pt.x, y: pt.y });
        if (pt.trail.length > 5) pt.trail.shift();

        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vy += 0.028; // gentle gravity
        pt.vx *= 0.985;
        pt.vy *= 0.985;
        pt.alpha -= pt.decay;

        if (pt.alpha <= 0.02) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        if (pt.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(pt.trail[0].x, pt.trail[0].y);
          for (let t = 1; t < pt.trail.length; t += 1) {
            ctx.lineTo(pt.trail[t].x, pt.trail[t].y);
          }
          ctx.strokeStyle = pt.color;
          ctx.globalAlpha = pt.alpha * 0.4;
          ctx.lineWidth = pt.size * 0.7;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
        ctx.fillStyle = pt.color;
        ctx.globalAlpha = pt.alpha;
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();
    window.addEventListener('resize', resize);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(rafId);
      if (autoFireTimer !== null) window.clearInterval(autoFireTimer);
      spawnBurstRef.current = null;
    };
  }, [enableFireworks, intensity]);

  // Launch a celebratory volley when fireworkTrigger increments
  useEffect(() => {
    if (fireworkTrigger <= 0 || !spawnBurstRef.current) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    spawnBurstRef.current(w * 0.28, h * 0.24);
    const t1 = window.setTimeout(() => spawnBurstRef.current?.(w * 0.72, h * 0.2), 340);
    const t2 = window.setTimeout(() => spawnBurstRef.current?.(w * 0.5, h * 0.17), 760);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [fireworkTrigger]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[2] pointer-events-none"
    />
  );
}
