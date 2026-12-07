"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Scales its child down (or up to `max`) so it always fits inside the parent box,
 * whatever the screen size or browser zoom. The parent must be `relative`.
 *
 * Product mockups have a fixed natural size (e.g. a 420px browser window); CSS
 * `scale()` alone doesn't shrink their layout box, which is what made cards
 * overflow on small phones. This measures both boxes and picks the right scale.
 */
export function Fit({ children, padding = 0.86, max = 1 }: { children: ReactNode; padding?: number; max?: number }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useLayoutEffect(() => {
    const o = outer.current;
    const i = inner.current;
    if (!o || !i) return;
    const measure = () => {
      // offsetWidth/Height ignore transforms, so this is the mockup's natural size.
      const s = Math.min(max, (o.clientWidth * padding) / i.offsetWidth, (o.clientHeight * padding) / i.offsetHeight);
      setScale(Number.isFinite(s) && s > 0 ? s : 1);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(o);
    ro.observe(i);
    return () => ro.disconnect();
  }, [padding, max]);

  return (
    <div ref={outer} className="pointer-events-none absolute inset-0 grid place-items-center overflow-hidden">
      <div
        ref={inner}
        className="transition-opacity duration-300"
        style={{ transform: `scale(${scale ?? 1})`, opacity: scale === null ? 0 : 1 }}
      >
        {children}
      </div>
    </div>
  );
}
