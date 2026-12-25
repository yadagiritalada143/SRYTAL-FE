import React, { useEffect, useRef } from 'react';
import { SnowIntensity } from '@interfaces/seasonal-theme';

interface SnowfallCanvasProps {
  intensity?: SnowIntensity;
  contained?: boolean;
  interactive?: boolean;
  celestial?: boolean;
  paused?: boolean;
  className?: string;
  zIndex?: number;
}

type FlakeKind = 'micro' | 'bokeh' | 'crystal';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftX: number;
  wobbleAmp: number;
  wobbleFreq: number;
  phase: number;
  opacity: number;
  rotation: number;
  rotSpeed: number;
  depth: number;
  kind: FlakeKind;
}

interface TwinkleStar {
  x: number;
  y: number;
  size: number;
  phase: number;
  speed: number;
  hue: 'white' | 'ice' | 'violet';
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

const INTENSITY_COUNT: Record<
  SnowIntensity,
  { desktop: number; mobile: number }
> = {
  light: { desktop: 58, mobile: 28 },
  medium: { desktop: 115, mobile: 52 },
  heavy: { desktop: 190, mobile: 86 }
};

function createFlake(
  width: number,
  height: number,
  scatterY: boolean
): Snowflake {
  const roll = Math.random();
  let kind: FlakeKind = 'micro';
  if (roll > 0.86) kind = 'crystal';
  else if (roll > 0.56) kind = 'bokeh';

  const depth =
    kind === 'crystal'
      ? 0.72 + Math.random() * 0.28
      : kind === 'bokeh'
        ? 0.42 + Math.random() * 0.42
        : 0.24 + Math.random() * 0.5;

  const radius =
    kind === 'crystal'
      ? 4.6 + Math.random() * 5.2
      : kind === 'bokeh'
        ? 2.8 + Math.random() * 4.2
        : 0.9 + Math.random() * 2.1;

  return {
    x: Math.random() * width,
    y: scatterY ? Math.random() * height : -radius * 2 - Math.random() * 40,
    radius,
    speedY: (0.4 + Math.random() * 1.1) * (0.5 + depth * 0.85),
    driftX: (Math.random() - 0.5) * 0.38,
    wobbleAmp: 0.28 + Math.random() * 0.82,
    wobbleFreq: 0.008 + Math.random() * 0.014,
    phase: Math.random() * Math.PI * 2,
    opacity:
      kind === 'crystal'
        ? 0.52 + Math.random() * 0.36
        : kind === 'bokeh'
          ? 0.16 + Math.random() * 0.28
          : 0.35 + Math.random() * 0.52,
    rotation: Math.random() * Math.PI * 2,
    rotSpeed: (Math.random() - 0.5) * 0.015,
    depth,
    kind
  };
}

function createStars(
  width: number,
  height: number,
  count: number
): TwinkleStar[] {
  const hues: Array<TwinkleStar['hue']> = ['white', 'ice', 'violet'];
  return Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height * 0.55,
    size: 0.9 + Math.random() * 1.8,
    phase: Math.random() * Math.PI * 2,
    speed: 0.016 + Math.random() * 0.025,
    hue: hues[Math.floor(Math.random() * hues.length)]
  }));
}

function drawCrystal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  rotation: number,
  opacity: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);

  // Soft ice halo behind crystal
  const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.35);
  halo.addColorStop(0, `rgba(224, 242, 254, ${opacity * 0.34})`);
  halo.addColorStop(1, 'rgba(224, 242, 254, 0)');
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.35, 0, Math.PI * 2);
  ctx.fillStyle = halo;
  ctx.fill();

  ctx.strokeStyle = `rgba(236, 248, 255, ${opacity})`;
  ctx.lineWidth = Math.max(0.8, r * 0.12);
  ctx.lineCap = 'round';

  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);

    // Outer dendrite pair
    const b1 = -r * 0.68;
    const bl1 = r * 0.24;
    ctx.moveTo(0, b1);
    ctx.lineTo(-bl1, b1 - bl1 * 0.65);
    ctx.moveTo(0, b1);
    ctx.lineTo(bl1, b1 - bl1 * 0.65);

    // Inner dendrite pair
    const b2 = -r * 0.38;
    const bl2 = r * 0.18;
    ctx.moveTo(0, b2);
    ctx.lineTo(-bl2, b2 - bl2 * 0.65);
    ctx.moveTo(0, b2);
    ctx.lineTo(bl2, b2 - bl2 * 0.65);

    ctx.stroke();
    ctx.rotate(Math.PI / 3);
  }

  ctx.beginPath();
  ctx.arc(0, 0, Math.max(0.85, r * 0.15), 0, Math.PI * 2);
  ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, opacity + 0.18)})`;
  ctx.fill();
  ctx.restore();
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  alpha: number,
  hue: TwinkleStar['hue']
) {
  const rgb =
    hue === 'ice'
      ? '186, 230, 253'
      : hue === 'violet'
        ? '221, 214, 254'
        : '255, 255, 255';
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
  ctx.beginPath();
  ctx.moveTo(0, -r * 2.2);
  ctx.quadraticCurveTo(0, 0, r * 2.2, 0);
  ctx.quadraticCurveTo(0, 0, 0, r * 2.2);
  ctx.quadraticCurveTo(0, 0, -r * 2.2, 0);
  ctx.quadraticCurveTo(0, 0, 0, -r * 2.2);
  ctx.fill();
  ctx.restore();
}

export const SnowfallCanvas: React.FC<SnowfallCanvasProps> = ({
  intensity = 'medium',
  contained = false,
  interactive = true,
  celestial = true,
  paused = false,
  className = '',
  zIndex = 40
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let tick = 0;
    let flakes: Snowflake[] = [];
    let stars: TwinkleStar[] = [];
    let shootingStar: ShootingStar | null = null;
    let nextShootTick = 260 + Math.floor(Math.random() * 240);

    let windTarget = 0;
    let windCurrent = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let tabHidden = false;

    const resize = () => {
      const parent = contained ? canvas.parentElement : null;
      const nextWidth = parent ? parent.clientWidth : window.innerWidth;
      const nextHeight = parent ? parent.clientHeight : window.innerHeight;
      if (nextWidth === 0 || nextHeight === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = nextWidth;
      height = nextHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const isMobile = nextWidth < 768;
      const baseCount = isMobile
        ? INTENSITY_COUNT[intensity].mobile
        : INTENSITY_COUNT[intensity].desktop;
      const targetCount = contained
        ? Math.max(20, Math.round(baseCount * 0.48))
        : baseCount;

      if (flakes.length === 0) {
        flakes = Array.from({ length: targetCount }, () =>
          createFlake(width, height, true)
        );
      } else if (flakes.length < targetCount) {
        while (flakes.length < targetCount) {
          flakes.push(createFlake(width, height, true));
        }
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }

      if (celestial) {
        stars = createStars(width, height, contained ? 10 : isMobile ? 12 : 22);
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      if (celestial) {
        for (const s of stars) {
          drawFourPointStar(ctx, s.x, s.y, s.size, 0.45, s.hue);
        }
      }
      for (const f of flakes) {
        if (f.kind === 'crystal') {
          drawCrystal(ctx, f.x, f.y, f.radius, f.rotation, f.opacity);
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(240, 249, 255, ${f.opacity})`;
          ctx.fill();
        }
      }
    };

    const spawnShootingStar = () => {
      const startX = width * (0.1 + Math.random() * 0.55);
      const startY = height * (0.04 + Math.random() * 0.24);
      const speed = 7 + Math.random() * 4.5;
      shootingStar = {
        x: startX,
        y: startY,
        vx: speed,
        vy: speed * (0.38 + Math.random() * 0.22),
        length: 85 + Math.random() * 65,
        life: 0,
        maxLife: 42 + Math.floor(Math.random() * 24)
      };
    };

    const animate = () => {
      if (tabHidden || paused) return;
      tick += 1;
      windCurrent += (windTarget - windCurrent) * 0.025;
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle celestial ice-glitter stars
      if (celestial) {
        for (const s of stars) {
          const alpha =
            0.14 + (Math.sin(tick * s.speed + s.phase) * 0.5 + 0.5) * 0.62;
          drawFourPointStar(ctx, s.x, s.y, s.size, alpha, s.hue);
        }

        // Occasional silky shooting star across the upper sky
        if (!shootingStar && tick >= nextShootTick) {
          spawnShootingStar();
          nextShootTick = tick + 420 + Math.floor(Math.random() * 460);
        }

        if (shootingStar) {
          shootingStar.x += shootingStar.vx;
          shootingStar.y += shootingStar.vy;
          shootingStar.life += 1;
          const progress = shootingStar.life / shootingStar.maxLife;
          const alpha = Math.sin(progress * Math.PI) * 0.85;
          const tailX = shootingStar.x - shootingStar.length;
          const tailY =
            shootingStar.y -
            shootingStar.length * (shootingStar.vy / shootingStar.vx);

          const grad = ctx.createLinearGradient(
            shootingStar.x,
            shootingStar.y,
            tailX,
            tailY
          );
          grad.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
          grad.addColorStop(0.28, `rgba(186, 230, 253, ${alpha * 0.72})`);
          grad.addColorStop(1, 'rgba(167, 139, 250, 0)');

          ctx.save();
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.8;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(shootingStar.x, shootingStar.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(shootingStar.x, shootingStar.y, 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.fill();
          ctx.restore();

          if (shootingStar.life >= shootingStar.maxLife) {
            shootingStar = null;
          }
        }
      }

      // 2. Multi-layered snow particles with gentle breeze & subtle cursor swirl
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.y += f.speedY;
        f.x +=
          f.driftX +
          Math.sin(tick * f.wobbleFreq + f.phase) * f.wobbleAmp +
          windCurrent * f.depth;
        f.rotation += f.rotSpeed;

        if (interactive && !contained) {
          const dx = f.x - pointerX;
          const dy = f.y - pointerY;
          const distSq = dx * dx + dy * dy;
          const repelRadius = 110;
          if (distSq > 4 && distSq < repelRadius * repelRadius) {
            const dist = Math.sqrt(distSq);
            const force = ((repelRadius - dist) / repelRadius) * 1.15 * f.depth;
            f.x += (dx / dist) * force;
            f.y += (dy / dist) * force * 0.35;
          }
        }

        if (f.y > height + f.radius * 2.5) {
          flakes[i] = createFlake(width, height, false);
          continue;
        }
        if (f.x > width + f.radius * 2.5) f.x = -f.radius * 2.5;
        if (f.x < -f.radius * 2.5) f.x = width + f.radius * 2.5;

        if (f.kind === 'crystal') {
          drawCrystal(ctx, f.x, f.y, f.radius, f.rotation, f.opacity);
        } else if (f.kind === 'bokeh') {
          const gradient = ctx.createRadialGradient(
            f.x,
            f.y,
            0,
            f.x,
            f.y,
            f.radius
          );
          gradient.addColorStop(0, `rgba(255, 255, 255, ${f.opacity})`);
          gradient.addColorStop(
            0.45,
            `rgba(219, 234, 254, ${f.opacity * 0.42})`
          );
          gradient.addColorStop(1, 'rgba(196, 181, 253, 0)');
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fillStyle = gradient;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(248, 252, 255, ${f.opacity})`;
          ctx.fill();
        }
      }

      rafId = window.requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!interactive) return;
      const ratio = e.clientX / Math.max(window.innerWidth, 1) - 0.5;
      windTarget = ratio * 1.35;
      pointerX = e.clientX;
      pointerY = e.clientY;
    };

    const handleMouseLeave = () => {
      pointerX = -9999;
      pointerY = -9999;
      windTarget = 0;
    };

    const handleVisibility = () => {
      tabHidden = document.hidden;
      if (tabHidden) {
        window.cancelAnimationFrame(rafId);
      } else if (!prefersReducedMotion && !paused) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    if (interactive && !prefersReducedMotion) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('mouseleave', handleMouseLeave);
    }
    document.addEventListener('visibilitychange', handleVisibility);

    let resizeObserver: ResizeObserver | null = null;
    if (
      contained &&
      canvas.parentElement &&
      typeof ResizeObserver !== 'undefined'
    ) {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(canvas.parentElement);
    }

    if (prefersReducedMotion || paused) {
      drawStatic();
    } else {
      rafId = window.requestAnimationFrame(animate);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibility);
      resizeObserver?.disconnect();
    };
  }, [intensity, contained, interactive, celestial, paused]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden='true'
      className={`seasonal-canvas-enter pointer-events-none select-none ${contained ? 'absolute inset-0 h-full w-full' : 'fixed inset-0 h-screen w-screen'} ${className}`}
      style={{ zIndex }}
    />
  );
};

export default SnowfallCanvas;
