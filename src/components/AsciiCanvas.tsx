"use client";

import { useEffect, useRef } from "react";

/**
 * Animated ASCII nebula: glyphs coloured along an indigo -> violet ->
 * pink -> orange sunset gradient, brightest in drifting blobs.
 */
export default function AsciiCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const glyphs = "·:+xX#%@80S$";
    // Sunset stops: indigo, violet, pink, orange
    const stops: Array<[number, [number, number, number]]> = [
      [0, [79, 70, 229]],
      [0.38, [139, 92, 246]],
      [0.68, [236, 72, 153]],
      [1, [249, 115, 22]],
    ];
    const colourAt = (t: number): [number, number, number] => {
      for (let i = 1; i < stops.length; i++) {
        if (t <= stops[i][0]) {
          const [t0, c0] = stops[i - 1];
          const [t1, c1] = stops[i];
          const k = (t - t0) / (t1 - t0);
          return [
            Math.round(c0[0] + (c1[0] - c0[0]) * k),
            Math.round(c0[1] + (c1[1] - c0[1]) * k),
            Math.round(c0[2] + (c1[2] - c0[2]) * k),
          ];
        }
      }
      return stops[stops.length - 1][1];
    };

    let raf = 0;
    let w = 0;
    let h = 0;
    const cell = 15;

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
      const time = t * 0.00022;
      // Drifting blob centres (normalised)
      const blobs: Array<[number, number, number]> = [
        [0.82 + Math.sin(time * 0.7) * 0.05, 0.18 + Math.cos(time * 0.5) * 0.06, 0.42],
        [0.68 + Math.cos(time * 0.6) * 0.06, 0.55 + Math.sin(time * 0.8) * 0.05, 0.46],
        [0.45 + Math.sin(time * 0.4) * 0.05, 0.92, 0.5],
      ];
      for (let y = 0; y < h; y += cell) {
        for (let x = 0; x < w; x += cell) {
          const nx = x / w;
          const ny = y / h;
          let field = 0;
          for (const [bx, by, r] of blobs) {
            const d = Math.hypot(nx - bx, (ny - by) * 1.25);
            field += Math.max(0, 1 - d / r) ** 2;
          }
          const wave =
            Math.sin(nx * 7 + time * 2.2) * 0.22 +
            Math.sin((nx + ny) * 10 - time * 1.6) * 0.2 +
            Math.sin(Math.hypot(nx - 0.7, ny - 0.4) * 16 - time * 2.6) * 0.22;
          const leftFade = Math.min(1, Math.max(0.12, (nx - 0.08) * 1.7));
          const v = Math.max(0, Math.min(1, (field * 0.85 + wave * 0.35) * leftFade));
          if (v < 0.07) continue;
          const flicker = Math.sin(x * 12.9898 + y * 78.233 + Math.floor(t / 420)) * 0.5 + 0.5;
          const gi = Math.min(
            glyphs.length - 1,
            Math.max(0, Math.floor(v * glyphs.length + (flicker - 0.5) * 1.6)),
          );
          const [r, g, b] = colourAt(Math.min(1, Math.max(0, ny * 0.92 + wave * 0.08)));
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${0.14 + v * 0.78})`;
          ctx.fillText(glyphs[gi], x, y);
        }
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };

    resize();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
