import type { JSX } from "react";
import type { CoverVariant } from "@/lib/site-data";

/**
 * Original, code-generated artwork for case-study covers.
 * The same seed always produces the same picture, so server and client
 * render identical SVG — no copyrighted images, no hydration mismatch.
 */

/** Small deterministic random number generator (mulberry32). */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const r2 = (n: number) => Math.round(n * 100) / 100;

const W = 600;
const H = 400;

function Orbits({ seed, accent, glow }: Art) {
  const rand = seeded(seed); // fresh generator per render → identical output every time
  return (
    <>
      {Array.from({ length: 14 }, (_, i) => (
        <ellipse
          key={i}
          cx={r2(W * 0.62)}
          cy={r2(H * 0.55)}
          rx={r2(40 + i * 26)}
          ry={r2(18 + i * 12 + rand() * 8)}
          transform={`rotate(${r2(-24 + rand() * 10)} ${W * 0.62} ${H * 0.55})`}
          fill="none"
          stroke={i % 3 === 0 ? glow : accent}
          strokeOpacity={r2(0.15 + (i / 14) * 0.5)}
          strokeWidth="1.2"
        />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} cx={r2(rand() * W)} cy={r2(rand() * H)} r={r2(2 + rand() * 3)} fill={glow} />
      ))}
    </>
  );
}

function Waves({ seed, accent, glow }: Art) {
  const rand = seeded(seed); // fresh generator per render → identical output every time
  return (
    <>
      {Array.from({ length: 22 }, (_, i) => {
        const amp = 20 + rand() * 30;
        const freq = 0.008 + rand() * 0.006;
        const phase = rand() * Math.PI * 2;
        const baseY = 60 + i * 14;
        let d = "";
        for (let x = 0; x <= W; x += 12) {
          const y = baseY + Math.sin(x * freq + phase) * amp;
          d += `${x === 0 ? "M" : "L"} ${x} ${r2(y)} `;
        }
        return (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={i % 4 === 0 ? glow : accent}
            strokeOpacity={r2(0.2 + (i / 22) * 0.6)}
            strokeWidth="1.4"
          />
        );
      })}
    </>
  );
}

function Dots({ seed, accent, glow }: Art) {
  const rand = seeded(seed); // fresh generator per render → identical output every time
  const cells: JSX.Element[] = [];
  const step = 24;
  const cx = W * 0.65;
  const cy = H * 0.45;
  for (let x = step; x < W; x += step) {
    for (let y = step; y < H; y += step) {
      const dist = Math.hypot(x - cx, y - cy);
      const r = Math.max(0.6, 7 - dist / 40 + rand() * 1.2);
      cells.push(
        <circle
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          r={r2(r)}
          fill={dist < 90 ? glow : accent}
          fillOpacity={r2(Math.max(0.15, 1 - dist / 380))}
        />
      );
    }
  }
  return <>{cells}</>;
}

function Bars({ seed, accent, glow }: Art) {
  const rand = seeded(seed); // fresh generator per render → identical output every time
  const count = 28;
  const bw = W / count;
  return (
    <>
      {Array.from({ length: count }, (_, i) => {
        const h = 60 + Math.sin(i / 3.2) * 50 + rand() * 120;
        return (
          <rect
            key={i}
            x={r2(i * bw + 3)}
            y={r2(H - h)}
            width={r2(bw - 6)}
            height={r2(h)}
            rx="4"
            fill={i % 5 === 0 ? glow : accent}
            fillOpacity={r2(0.35 + (h / 230) * 0.5)}
          />
        );
      })}
    </>
  );
}

type Art = { seed: number; accent: string; glow: string };

const ARTS: Record<CoverVariant, (p: Art) => JSX.Element> = {
  orbits: Orbits,
  waves: Waves,
  dots: Dots,
  bars: Bars,
};

export function GenerativeCover({
  variant,
  seed,
  palette,
  title,
  className,
}: {
  variant: CoverVariant;
  seed: number;
  palette: [string, string, string];
  title: string;
  className?: string;
}) {
  const [bg, accent, glow] = palette;
  const Art = ARTS[variant];
  // Unique per artwork so two covers on one page never share a gradient.
  const gid = `cover-${variant}-${seed}-${palette.join("").replace(/#/g, "")}`;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={`Abstract cover artwork for ${title}`}
    >
      <defs>
        <radialGradient id={gid} cx="70%" cy="40%" r="80%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.35" />
          <stop offset="100%" stopColor={bg} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={bg} />
      <rect width={W} height={H} fill={`url(#${gid})`} />
      <Art seed={seed} accent={accent} glow={glow} />
    </svg>
  );
}
