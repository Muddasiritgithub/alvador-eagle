"use client";

import { useEffect, useRef } from "react";

type Blob = {
  color: string;
  x: number;
  y: number;
  r: number;
  ax: number;
  ay: number;
  speed: number;
  phase: number;
};

const BLOBS: Blob[] = [
  { color: "#2F7FE8", x: 0.15, y: 0.3, r: 0.55, ax: 0.18, ay: 0.15, speed: 0.17, phase: 0 },
  { color: "#1FA55B", x: 0.75, y: 0.15, r: 0.45, ax: 0.15, ay: 0.2, speed: 0.21, phase: 1.3 },
  { color: "#FFC94D", x: 0.55, y: 0.75, r: 0.5, ax: 0.22, ay: 0.12, speed: 0.14, phase: 2.6 },
  { color: "#FF7A1A", x: 0.92, y: 0.55, r: 0.42, ax: 0.12, ay: 0.2, speed: 0.19, phase: 4.1 },
  { color: "#E8352B", x: 0.35, y: 0.9, r: 0.5, ax: 0.16, ay: 0.14, speed: 0.24, phase: 5.2 },
];

/**
 * Living mesh gradient. Rendered at a tiny resolution and stretched by CSS,
 * so the browser's bilinear scaling does the blurring for free.
 */
export function GradientCanvas({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const W = 160;
    const H = 90;
    canvas.width = W;
    canvas.height = H;

    const draw = (t: number) => {
      ctx.fillStyle = "#F04A2C";
      ctx.fillRect(0, 0, W, H);
      for (const b of BLOBS) {
        const cx = (b.x + Math.sin(t * b.speed + b.phase) * b.ax) * W;
        const cy = (b.y + Math.cos(t * b.speed * 1.3 + b.phase) * b.ay) * H;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, b.r * W);
        g.addColorStop(0, b.color);
        g.addColorStop(1, `${b.color}00`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
      }
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(4);
      return;
    }

    let raf = 0;
    let visible = true;
    let last = 0;
    const start = performance.now();
    // 30 fps is plenty for a slow-moving gradient and halves the CPU work.
    const loop = (now: number) => {
      if (visible && now - last > 33) {
        last = now;
        draw((now - start) / 1000);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const io = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting;
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}
