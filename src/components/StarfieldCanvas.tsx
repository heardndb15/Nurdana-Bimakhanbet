"use client";

import { useEffect, useRef } from "react";

interface Star {
  x: number;
  y: number;
  layer: number; // 0 = far, 1 = mid, 2 = near
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  tint: string;
  bright: boolean;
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

const STAR_TINTS = [
  "240, 246, 255", // crisp ice-white
  "214, 234, 255", // pale starlight blue
  "164, 217, 247", // icy cyan
  "186, 214, 250", // soft steel blue
];

/**
 * Lightweight, optimized multi-layer HTML5 Canvas starfield.
 * - Delicate depth-layered stars with gentle twinkling
 * - Subtle scroll + pointer parallax (reduced on touch/mobile)
 * - Rare, quiet shooting stars (one at a time, long random intervals)
 * - Respects prefers-reduced-motion
 */
export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);
    let rafId = 0;

    let scrollY = window.scrollY;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const stars: Star[] = [];
    let shootingStar: ShootingStar | null = null;
    let nextShootAt = performance.now() + 4500 + Math.random() * 5500;

    const createStars = () => {
      stars.length = 0;
      // Scale star density tastefully by viewport area (lighter on mobile)
      const isMobile = width < 768;
      const count = isMobile
        ? Math.min(105, Math.round((width * height) / 3600))
        : Math.min(230, Math.round((width * height) / 5600));

      for (let i = 0; i < count; i++) {
        const rand = Math.random();
        const layer = rand < 0.62 ? 0 : rand < 0.9 ? 1 : 2;
        const bright = layer === 2 && Math.random() < 0.28;

        const radius =
          layer === 0
            ? Math.random() * 0.55 + 0.35
            : layer === 1
              ? Math.random() * 0.75 + 0.55
              : bright
                ? Math.random() * 0.9 + 1.05
                : Math.random() * 0.65 + 0.75;

        const baseAlpha =
          layer === 0
            ? Math.random() * 0.28 + 0.14
            : layer === 1
              ? Math.random() * 0.35 + 0.25
              : bright
                ? Math.random() * 0.28 + 0.62
                : Math.random() * 0.32 + 0.38;

        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          layer,
          radius,
          baseAlpha,
          twinkleSpeed: 0.35 + Math.random() * 1.1,
          twinklePhase: Math.random() * Math.PI * 2,
          tint: STAR_TINTS[Math.floor(Math.random() * STAR_TINTS.length)],
          bright,
        });
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1.5 : 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createStars();
    };

    const spawnShootingStar = () => {
      const startX = width * (0.12 + Math.random() * 0.68);
      const startY = height * (0.04 + Math.random() * 0.32);
      const angle = (Math.PI / 180) * (22 + Math.random() * 16);
      const speed = 5.4 + Math.random() * 2.8;
      shootingStar = {
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: 95 + Math.random() * 85,
        life: 0,
        maxLife: 58 + Math.random() * 28,
      };
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onMouseMove = (e: MouseEvent) => {
      pointer.tx = e.clientX / width - 0.5;
      pointer.ty = e.clientY / height - 0.5;
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    if (isFinePointer && !prefersReduced) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
    }

    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      const t = now * 0.001;
      pointer.x += (pointer.tx - pointer.x) * 0.035;
      pointer.y += (pointer.ty - pointer.y) * 0.035;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const parallaxFactor = s.layer === 0 ? 0.025 : s.layer === 1 ? 0.055 : 0.095;
        const mouseFactor = s.layer === 0 ? 4 : s.layer === 1 ? 10 : 18;

        const px =
          ((s.x + pointer.x * mouseFactor) % width + width) % width;
        const py =
          ((s.y - scrollY * parallaxFactor + pointer.y * mouseFactor) % height +
            height) %
          height;

        const twinkle = prefersReduced
          ? 1
          : 0.72 + 0.28 * Math.sin(t * s.twinkleSpeed + s.twinklePhase);
        const alpha = s.baseAlpha * twinkle;

        if (s.bright) {
          const halo = ctx.createRadialGradient(px, py, 0, px, py, s.radius * 5.2);
          halo.addColorStop(0, `rgba(${s.tint}, ${alpha * 0.48})`);
          halo.addColorStop(0.45, `rgba(110, 186, 255, ${alpha * 0.14})`);
          halo.addColorStop(1, "rgba(110, 186, 255, 0)");
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(px, py, s.radius * 5.2, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${s.tint}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rare, delicate shooting star (disabled when reduced-motion is preferred)
      if (!prefersReduced) {
        if (!shootingStar && now >= nextShootAt) {
          spawnShootingStar();
          nextShootAt = now + 8500 + Math.random() * 9000;
        }

        if (shootingStar) {
          shootingStar.x += shootingStar.vx;
          shootingStar.y += shootingStar.vy;
          shootingStar.life += 1;

          const progress = shootingStar.life / shootingStar.maxLife;
          const fade =
            progress < 0.2
              ? progress / 0.2
              : progress > 0.72
                ? (1 - progress) / 0.28
                : 1;

          const speedMag = Math.hypot(shootingStar.vx, shootingStar.vy);
          const tailX = shootingStar.x - (shootingStar.vx / speedMag) * shootingStar.length;
          const tailY = shootingStar.y - (shootingStar.vy / speedMag) * shootingStar.length;

          const grad = ctx.createLinearGradient(
            tailX,
            tailY,
            shootingStar.x,
            shootingStar.y
          );
          grad.addColorStop(0, "rgba(145, 215, 255, 0)");
          grad.addColorStop(0.65, `rgba(164, 217, 247, ${0.28 * fade})`);
          grad.addColorStop(1, `rgba(245, 250, 255, ${0.78 * fade})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.15;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(tailX, tailY);
          ctx.lineTo(shootingStar.x, shootingStar.y);
          ctx.stroke();

          ctx.fillStyle = `rgba(245, 250, 255, ${0.85 * fade})`;
          ctx.beginPath();
          ctx.arc(shootingStar.x, shootingStar.y, 1.25, 0, Math.PI * 2);
          ctx.fill();

          if (
            shootingStar.life >= shootingStar.maxLife ||
            shootingStar.x > width + 120 ||
            shootingStar.y > height + 120
          ) {
            shootingStar = null;
          }
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw(performance.now());

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
