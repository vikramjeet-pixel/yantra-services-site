"use client";

import { useEffect, useRef } from "react";

/** Original animated ASCII wave field rendered on canvas. */
export default function AsciiCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const glyphs = "·:+xX#%@";
    const pointer = { x: -9999, y: -9999 };
    let raf = 0;
    let w = 0;
    let h = 0;
    const cell = 16;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      w = parent.clientWidth;
      h = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = `${cell}px ui-monospace, monospace`;
      ctx.textBaseline = "top";
      const time = t * 0.00035;
      for (let y = 0; y < h; y += cell) {
        for (let x = 0; x < w; x += cell) {
          const nx = x / w;
          const ny = y / h;
          const wave =
            Math.sin(nx * 6 + time * 2) * 0.35 +
            Math.sin((nx + ny) * 9 - time * 1.4) * 0.3 +
            Math.sin(Math.hypot(nx - 0.72, ny - 0.35) * 14 - time * 2.4) * 0.35;
          const horizon = 1 - Math.abs(ny - 0.62) * 1.6;
          const dist = Math.hypot(x - pointer.x, y - pointer.y);
          const glow = Math.max(0, 1 - dist / 260) ** 2;
          const v = Math.max(0, Math.min(1, (wave * 0.5 + 0.5) * horizon + glow * 0.85));
          if (v < 0.08) continue;
          const g = glyphs[Math.min(glyphs.length - 1, Math.floor(v * glyphs.length))];
          const amber = v > 0.72;
          ctx.fillStyle = amber
            ? `rgba(245, 166, 35, ${0.25 + v * 0.7})`
            : `rgba(245, 243, 238, ${0.05 + v * 0.3})`;
          ctx.fillText(g, x, y);
        }
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
