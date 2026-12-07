"use client";

import { animate, useInView } from "framer-motion";
import { useEffect, useRef } from "react";
import { Reveal } from "@/components/ui/reveal";
import { stats } from "@/lib/site-data";

/* ------------------------------------------------------------------ */
/* 3D dotted globe drawn on a <canvas>                                 */
/* ------------------------------------------------------------------ */

type Vec3 = [number, number, number];

// [latitude, longitude] of the hub and the cities it delivers to.
const HUB: [number, number] = [30.4, 69.3]; // our home base
const CITIES: [number, number][] = [
  [51.5, -0.1], // London
  [40.7, -74], // New York
  [52.5, 13.4], // Berlin
  [25.2, 55.3], // Dubai
  [43.7, -79.4], // Toronto
  [-33.9, 151.2], // Sydney
  [1.35, 103.8], // Singapore
];

const toRad = (d: number) => (d * Math.PI) / 180;

/** Latitude/longitude → point on a unit sphere. */
function toVec(lat: number, lon: number): Vec3 {
  const la = toRad(lat);
  const lo = toRad(lon);
  return [Math.cos(la) * Math.cos(lo), Math.sin(la), Math.cos(la) * Math.sin(lo)];
}

/** Spherical interpolation between two unit vectors (follows the globe's surface). */
function slerp(a: Vec3, b: Vec3, t: number): Vec3 {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const omega = Math.acos(dot);
  if (omega < 1e-6) return a;
  const s = Math.sin(omega);
  const k1 = Math.sin((1 - t) * omega) / s;
  const k2 = Math.sin(t * omega) / s;
  return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
}

/** Evenly spaced points over a sphere (Fibonacci lattice). */
function spherePoints(count: number): Vec3[] {
  const pts: Vec3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = golden * i;
    pts.push([Math.cos(theta) * r, y, Math.sin(theta) * r]);
  }
  return pts;
}

function Globe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const dots = spherePoints(800);
    const hub = toVec(...HUB);
    // Each route is pre-sampled into 60 points, lifted off the surface in the middle.
    const routes = CITIES.map(([lat, lon]) => {
      const target = toVec(lat, lon);
      return Array.from({ length: 60 }, (_, i) => {
        const t = i / 59;
        const p = slerp(hub, target, t);
        const lift = 1 + Math.sin(Math.PI * t) * 0.22;
        return [p[0] * lift, p[1] * lift, p[2] * lift] as Vec3;
      });
    });

    const tilt = 0.4;
    let size = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      size = canvas.clientWidth;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
    };
    resize();
    window.addEventListener("resize", resize);

    /** Rotate around Y (spin), then X (tilt), and project to 2D. z > 0 faces the viewer. */
    const project = (v: Vec3, spin: number) => {
      const cosS = Math.cos(spin);
      const sinS = Math.sin(spin);
      const x = v[0] * cosS - v[2] * sinS;
      const z1 = v[0] * sinS + v[2] * cosS;
      const y = v[1] * Math.cos(tilt) - z1 * Math.sin(tilt);
      const z = v[1] * Math.sin(tilt) + z1 * Math.cos(tilt);
      const R = size * 0.42;
      return { x: size / 2 + x * R, y: size / 2 - y * R, z };
    };

    const draw = (time: number) => {
      const spin = -1.3 + time * 0.12;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      // Soft atmosphere glow
      const glow = ctx.createRadialGradient(size / 2, size / 2, size * 0.3, size / 2, size / 2, size * 0.5);
      glow.addColorStop(0, "rgba(47,127,232,0.10)");
      glow.addColorStop(1, "rgba(47,127,232,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, size, size);

      for (const d of dots) {
        const p = project(d, spin);
        if (p.z < 0) continue;
        ctx.fillStyle = `rgba(160,175,210,${0.12 + p.z * 0.55})`;
        ctx.fillRect(p.x, p.y, 1.6, 1.6);
      }

      routes.forEach((route, i) => {
        // Faint full arc
        ctx.beginPath();
        let started = false;
        for (const v of route) {
          const p = project(v, spin);
          if (p.z < -0.1) {
            started = false;
            continue;
          }
          if (started) ctx.lineTo(p.x, p.y);
          else ctx.moveTo(p.x, p.y);
          started = true;
        }
        ctx.strokeStyle = "rgba(232,53,43,0.35)";
        ctx.lineWidth = 1;
        ctx.stroke();

        // Bright "packet" travelling along the arc
        const head = ((time * 0.35 + i * 0.37) % 1) * (route.length - 1);
        const point = route[Math.floor(head)];
        if (point) {
          const p = project(point, spin);
          if (p.z > -0.1) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
            ctx.fillStyle = "#FFC94D";
            ctx.shadowColor = "#F5A623";
            ctx.shadowBlur = 10;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }

        // Destination marker
        const end = route[route.length - 1];
        if (end) {
          const p = project(end, spin);
          if (p.z > 0) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fillStyle = "#1FA55B";
            ctx.fill();
          }
        }
      });

      // Hub marker
      const h = project(hub, spin);
      if (h.z > 0) {
        ctx.beginPath();
        ctx.arc(h.x, h.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = "#F5A623";
        ctx.fill();
      }
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(0);
      return () => window.removeEventListener("resize", resize);
    }

    let raf = 0;
    let visible = false;
    let last = 0; // throttle to ~30 fps
    const start = performance.now();
    const loop = (now: number) => {
      if (visible && now - last > 33) {
        last = now;
        draw((now - start) / 1000);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const io = new IntersectionObserver(([e]) => {
      visible = !!e?.isIntersecting;
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="aspect-square w-full max-w-[560px]"
      role="img"
      aria-label="Globe showing delivery routes from our home base to London, New York, Berlin, Dubai, Toronto, Sydney and Singapore"
    />
  );
}

/* ------------------------------------------------------------------ */
/* Count-up stat                                                        */
/* ------------------------------------------------------------------ */

function Counter({ value, decimals = 0, suffix }: { value: number; decimals?: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const el = ref.current;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = v.toFixed(decimals) + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, value, decimals, suffix]);

  // Server-rendered with the final value so crawlers and no-JS users see real numbers.
  return <span ref={ref}>{value.toFixed(decimals) + suffix}</span>;
}

export function GlobalReach() {
  return (
    <section id="global" className="relative overflow-hidden bg-ink pb-28 text-text-primary">
      <div className="mx-auto grid max-w-6xl items-center gap-12 border-t border-ink-border px-6 pt-28 lg:grid-cols-2 [&>*]:min-w-0">
        <Reveal>
          <p className="font-semibold text-brand-amber">Global delivery</p>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            One team, working across your time zone.
          </h2>
          <p className="mt-5 text-lg text-text-muted">
            We overlap with UK and EU business hours every day and keep a dedicated window
            for North American clients — so decisions happen in hours, not days.
          </p>
          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10">
            {stats.map((s) => (
              <div key={s.label} className="border-l-2 border-brand-amber/60 pl-4">
                <dt className="text-sm text-text-muted">{s.label}</dt>
                <dd className="mt-1 font-display text-4xl font-semibold">
                  <Counter value={s.value} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
        <div className="flex justify-center">
          <Globe />
        </div>
      </div>
    </section>
  );
}
