"use client";

import { useEffect, useRef } from "react";

/**
 * Full-page aurora backdrop: flowing silk ribbons of sunset light,
 * fine contour lines and a faint star field, fixed behind the whole
 * homepage so the design spreads across every section. Ribbons drift
 * slowly and shift with scroll for a gentle parallax.
 */
export default function AuroraBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0;
    let h = 0;
    let scroll = 0;
    let mx = 0.72;
    let my = 0.3;

    // Deterministic star field
    const stars = Array.from({ length: 170 }, (_, i) => {
      const seed = Math.sin(i * 127.1 + 311.7) * 43758.5453;
      const seed2 = Math.sin(i * 269.5 + 183.3) * 28001.8384;
      return {
        x: seed - Math.floor(seed),
        y: seed2 - Math.floor(seed2),
        r: 0.5 + ((i * 37) % 10) / 9,
        phase: i * 0.7,
      };
    });

    const ribbons = [
      { base: 0.16, amp: 0.13, thick: 0.34, speed: 0.42, hue: "79,70,229", alpha: 0.34 },
      { base: 0.34, amp: 0.17, thick: 0.4, speed: 0.3, hue: "139,92,246", alpha: 0.3 },
      { base: 0.55, amp: 0.15, thick: 0.38, speed: 0.36, hue: "236,72,153", alpha: 0.24 },
      { base: 0.76, amp: 0.18, thick: 0.42, speed: 0.26, hue: "249,115,22", alpha: 0.2 },
      { base: 0.95, amp: 0.12, thick: 0.3, speed: 0.38, hue: "168,85,247", alpha: 0.18 },
    ];

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const waveY = (x: number, r: (typeof ribbons)[number], t: number, i: number) => {
      const nx = x / w;
      const drift = Math.sin(scroll * 0.00045 + i * 1.3) * 0.09;
      return (
        h *
        (r.base -
          drift +
          Math.sin(nx * 3.1 + t * r.speed + i * 1.7) * r.amp * 0.55 +
          Math.sin(nx * 6.7 - t * r.speed * 1.6 + i) * r.amp * 0.28 +
          Math.sin(nx * 1.4 + t * r.speed * 0.6) * r.amp * 0.4)
      );
    };

    const draw = (now: number) => {
      const t = now * 0.001;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#030304";
      ctx.fillRect(0, 0, w, h);

      // Soft ambient glows that follow the scroll journey
      const glowShift = Math.sin(scroll * 0.0004) * h * 0.12;
      const glows: Array<[number, number, number, string, number]> = [
        [w * 0.82, h * 0.12 - glowShift * 0.4, w * 0.55, "79,70,229", 0.16],
        [w * 0.15, h * 0.55 - glowShift * 0.25, w * 0.5, "236,72,153", 0.1],
        [w * 0.75, h * 0.95 - glowShift * 0.3, w * 0.52, "249,115,22", 0.1],
        [w * mx, h * my, w * 0.34, "139,92,246", 0.08],
      ];
      for (const [gx, gy, gr, hue, a] of glows) {
        const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, gr);
        g.addColorStop(0, `rgba(${hue},${a})`);
        g.addColorStop(1, `rgba(${hue},0)`);
        ctx.fillStyle = g;
        ctx.fillRect(gx - gr, gy - gr, gr * 2, gr * 2);
      }

      ctx.globalCompositeOperation = "lighter";

      // Silk ribbons: filled bands between two flowing curves
      ribbons.forEach((r, i) => {
        for (const pass of [1, 0.55, 0.28]) {
          ctx.beginPath();
          const step = Math.max(14, w / 90);
          for (let x = -step; x <= w + step; x += step) {
            const y = waveY(x, r, t, i);
            if (x === -step) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          for (let x = w + step; x >= -step; x -= step) {
            const y = waveY(x, r, t, i) + h * r.thick * pass;
            ctx.lineTo(x, y);
          }
          ctx.closePath();
          const grad = ctx.createLinearGradient(0, h * (r.base - 0.25), 0, h * (r.base + r.thick));
          grad.addColorStop(0, `rgba(${r.hue},0)`);
          grad.addColorStop(0.45, `rgba(${r.hue},${r.alpha * (pass === 1 ? 0.32 : 0.5)})`);
          grad.addColorStop(1, `rgba(${r.hue},0)`);
          ctx.fillStyle = grad;
          ctx.fill();
        }

        // Bright crest line along each ribbon
        ctx.beginPath();
        const step = Math.max(10, w / 120);
        for (let x = -step; x <= w + step; x += step) {
          const y = waveY(x, r, t, i) + h * r.thick * 0.16;
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const lineGrad = ctx.createLinearGradient(0, 0, w, 0);
        lineGrad.addColorStop(0, `rgba(${r.hue},0)`);
        lineGrad.addColorStop(0.3, `rgba(${r.hue},${r.alpha * 0.75})`);
        lineGrad.addColorStop(0.72, `rgba(${r.hue},${r.alpha * 0.55})`);
        lineGrad.addColorStop(1, `rgba(${r.hue},0)`);
        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      });

      // Fine contour echoes under the ribbons
      ctx.lineWidth = 1;
      for (let k = 0; k < 14; k++) {
        const r = ribbons[k % ribbons.length];
        ctx.beginPath();
        const step = Math.max(18, w / 70);
        for (let x = -step; x <= w + step; x += step) {
          const y = waveY(x, r, t, k % ribbons.length) + h * (0.06 + k * 0.045);
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${r.hue},${0.055 - k * 0.0025})`;
        ctx.stroke();
      }

      // Stars
      for (const s of stars) {
        const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 1.4 + s.phase));
        ctx.beginPath();
        ctx.arc(s.x * w, ((s.y * h - scroll * 0.03) % h + h) % h, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${0.22 * tw})`;
        ctx.fill();
      }

      ctx.globalCompositeOperation = "source-over";

      // Gentle vignette so text stays readable everywhere
      const v = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.35, w / 2, h / 2, Math.max(w, h) * 0.85);
      v.addColorStop(0, "rgba(3,3,4,0)");
      v.addColorStop(1, "rgba(3,3,4,0.55)");
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, w, h);

      if (!reduced) raf = requestAnimationFrame(draw);
    };

    const onScroll = () => {
      scroll = window.scrollY;
      if (reduced) draw(performance.now());
    };
    const onMove = (e: PointerEvent) => {
      mx = e.clientX / window.innerWidth;
      my = e.clientY / window.innerHeight;
    };

    resize();
    scroll = window.scrollY;
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
