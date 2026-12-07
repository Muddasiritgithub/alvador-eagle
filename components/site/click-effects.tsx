"use client";

import { useEffect } from "react";

// Brand colours from the logo.
const COLORS = ["#E8352B", "#FF7A1A", "#F5A623", "#1FA55B", "#2F7FE8"];
const SPARKS = 8;
const CLICKABLE = 'a, button, summary, label, select, [role="tab"], [role="button"]';

/** Draws one ring + a burst of coloured sparks at the given screen position. */
function burst(x: number, y: number) {
  const root = document.createElement("div");
  root.className = "click-fx";
  root.style.left = `${x}px`;
  root.style.top = `${y}px`;

  const ring = document.createElement("span");
  ring.className = "click-fx__ring";
  root.appendChild(ring);

  const offset = Math.random() * 45; // rotate each burst a little so they never look identical
  for (let i = 0; i < SPARKS; i++) {
    const spark = document.createElement("span");
    spark.className = "click-fx__spark";
    spark.style.setProperty("--a", `${offset + (360 / SPARKS) * i}deg`);
    spark.style.setProperty("--c", COLORS[i % COLORS.length] ?? COLORS[0]!);
    root.appendChild(spark);
  }

  document.body.appendChild(root);
  window.setTimeout(() => root.remove(), 700);
}

/**
 * Site-wide click feedback. One listener on the document handles every
 * clickable element, so no component needs to know about it.
 */
export function ClickEffects() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return; // left click / tap only
      const target = e.target as HTMLElement | null;
      if (!target?.closest(CLICKABLE)) return;
      burst(e.clientX, e.clientY);
    };

    document.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return null;
}
