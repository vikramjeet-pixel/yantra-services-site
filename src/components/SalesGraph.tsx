"use client";

import { useEffect, useRef } from "react";

const MONTHS = ["Month 1", "Month 2", "Month 3", "Month 4", "Month 5", "Month 6"];
const WITHOUT = [100, 102, 99, 103, 101, 104];
const WITH = [100, 121, 148, 179, 214, 252];

/**
 * Animated sales-growth graph: a flat grey "without Yantra" line vs a
 * rising sunset "with Yantra" line that draws itself in a loop, with a
 * travelling pulse dot and ticking counters. Illustrative scenario.
 */
export default function SalesGraph({ compact = false }: { compact?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pctRef = useRef<HTMLSpanElement>(null);
  const ordersRef = useRef<HTMLSpanElement>(null);
  const callsRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let w = 0;
    let h = 0;
    let visible = false;
    let start = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      w = parent.clientWidth;
      h = Math.max(230, Math.min(440, w * 0.52));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ease = (x: number) => 1 - Math.pow(1 - x, 3);

    const draw = (now: number) => {
      if (!visible && !reduced) {
        raf = requestAnimationFrame(draw);
        return;
      }
      if (!start) start = now;
      const elapsed = reduced ? 99999 : now - start;
      const drawP = ease(Math.min(1, elapsed / 3600)); // rises once, then stays
      const holdFade = 1;

      ctx.clearRect(0, 0, w, h);
      const padL = 40;
      const padR = w < 430 ? 78 : 86;
      const padT = 34;
      const padB = 42;
      const iw = w - padL - padR;
      const ih = h - padT - padB;
      const maxV = 275;
      const minV = 70;
      const X = (i: number) => padL + (i / (MONTHS.length - 1)) * iw;
      const Y = (v: number) => padT + ih - ((v - minV) / (maxV - minV)) * ih;

      // Grid + y-axis labels
      ctx.font = "11px ui-monospace, monospace";
      for (let g = 0; g <= 4; g++) {
        const y = padT + (ih / 4) * g;
        const val = Math.round(maxV - ((maxV - minV) / 4) * g);
        ctx.fillStyle = "rgba(255,255,255,0.38)";
        ctx.textAlign = "left";
        ctx.fillText(String(val), padL, y - 6);
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(padL + iw, y);
        ctx.strokeStyle = "rgba(255,255,255,0.07)";
        ctx.setLineDash([3, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      MONTHS.forEach((m, i) => {
        ctx.fillStyle = "rgba(255,255,255,0.42)";
        ctx.textAlign = i === 0 ? "left" : i === MONTHS.length - 1 ? "right" : "center";
        ctx.fillText(w < 560 ? `M${i + 1}` : m.toUpperCase(), X(i), h - 14);
      });

      const totalSegs = MONTHS.length - 1;
      const upto = drawP * totalSegs;

      const pointAt = (data: number[], t: number): [number, number] => {
        const i = Math.min(totalSegs - 0.0001, Math.max(0, t));
        const i0 = Math.floor(i);
        const frac = i - i0;
        // smoothstep between points for a curved feel
        const s = frac * frac * (3 - 2 * frac);
        return [X(i), Y(data[i0] + (data[i0 + 1] - data[i0]) * s)];
      };

      const tracePath = (data: number[], t: number) => {
        ctx.beginPath();
        const steps = Math.max(2, Math.floor(t * 28));
        for (let sIdx = 0; sIdx <= steps; sIdx++) {
          const [x, y] = pointAt(data, (sIdx / steps) * t);
          if (sIdx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
      };

      // Area under the "with" line
      if (upto > 0.02) {
        tracePath(WITH, upto);
        const [ex] = pointAt(WITH, upto);
        ctx.lineTo(ex, padT + ih);
        ctx.lineTo(X(0), padT + ih);
        ctx.closePath();
        const area = ctx.createLinearGradient(0, padT, 0, padT + ih);
        area.addColorStop(0, `rgba(236,72,153,${0.3 * holdFade})`);
        area.addColorStop(0.6, `rgba(139,92,246,${0.14 * holdFade})`);
        area.addColorStop(1, "rgba(79,70,229,0)");
        ctx.fillStyle = area;
        ctx.fill();
      }

      // Without line (flat, grey)
      tracePath(WITHOUT, upto);
      ctx.strokeStyle = `rgba(255,255,255,${0.34 * holdFade})`;
      ctx.lineWidth = 2;
      ctx.lineJoin = "round";
      ctx.stroke();

      // With line (sunset, glowing)
      const lineGrad = ctx.createLinearGradient(padL, 0, padL + iw, 0);
      lineGrad.addColorStop(0, "#818cf8");
      lineGrad.addColorStop(0.38, "#a78bfa");
      lineGrad.addColorStop(0.68, "#f472b6");
      lineGrad.addColorStop(1, "#fb923c");
      ctx.save();
      ctx.globalAlpha = holdFade;
      ctx.shadowColor = "rgba(236,72,153,0.65)";
      ctx.shadowBlur = 16;
      tracePath(WITH, upto);
      ctx.strokeStyle = lineGrad;
      ctx.lineWidth = 3.4;
      ctx.lineCap = "round";
      ctx.stroke();
      ctx.restore();

      // "Yantra goes live" marker at month 1 start
      const [lx, ly] = pointAt(WITH, 0);
      ctx.beginPath();
      ctx.moveTo(lx, padT - 6);
      ctx.lineTo(lx, padT + ih);
      ctx.strokeStyle = "rgba(255,255,255,0.16)";
      ctx.setLineDash([4, 5]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "rgba(255,255,255,0.65)";
      ctx.textAlign = "left";
      ctx.fillText("YANTRA GOES LIVE", lx + 10, padT + 16);
      void ly;

      // Data dots
      for (let i = 0; i < MONTHS.length; i++) {
        if (upto < i) break;
        const [dx, dy] = pointAt(WITH, i);
        ctx.beginPath();
        ctx.arc(dx, dy, 4, 0, Math.PI * 2);
        ctx.fillStyle = "#0b0b10";
        ctx.globalAlpha = holdFade;
        ctx.fill();
        ctx.strokeStyle = "#f472b6";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }

      // Travelling pulse dot at the head of the with-line
      const [hx, hy] = pointAt(WITH, upto);
      const pulse = 1 + 0.35 * Math.sin(now * 0.006);
      ctx.beginPath();
      ctx.arc(hx, hy, 13 * pulse, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(249,115,22,${0.16 * holdFade})`;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(hx, hy, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = "#fff";
      ctx.globalAlpha = holdFade;
      ctx.fill();
      ctx.globalAlpha = 1;

      // End labels
      if (drawP > 0.55) {
        const a = Math.min(1, (drawP - 0.55) / 0.3) * holdFade;
        ctx.textAlign = "left";
        ctx.font = `bold ${w < 430 ? 13 : 15}px ui-monospace, monospace`;
        ctx.fillStyle = `rgba(251,146,60,${a})`;
        ctx.fillText("+152%", X(5) + 12, Y(WITH[5]) + 5);
        ctx.font = "11px ui-monospace, monospace";
        ctx.fillStyle = `rgba(255,255,255,${0.5 * a})`;
        ctx.fillText("WITH YANTRA", X(5) + 12, Y(WITH[5]) + 23);
        ctx.fillStyle = `rgba(255,255,255,${0.42 * a})`;
        ctx.fillText("+4% WITHOUT", X(5) + 12, Y(WITHOUT[5]) + 5);
      }

      // Counters
      const pct = Math.round(152 * drawP);
      const orders = Math.round(1240 + (3125 - 1240) * drawP);
      const calls = Math.round(62 + 38 * drawP);
      if (pctRef.current) pctRef.current.textContent = `+${pct}%`;
      if (ordersRef.current) ordersRef.current.textContent = orders.toLocaleString("en-GB");
      if (callsRef.current) callsRef.current.textContent = `${calls}%`;

      if (!reduced && elapsed < 4200) raf = requestAnimationFrame(draw);
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible) start = 0;
      },
      { threshold: 0.25 },
    );
    io.observe(canvas);

    resize();
    raf = requestAnimationFrame(draw);
    const ro = new ResizeObserver(() => resize());
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="min-w-0">
      <div className={`grid grid-cols-3 ${compact ? "gap-2 sm:gap-3" : "gap-4"}`}>
        {[
          { label: "Sales Growth", ref: pctRef, initial: "+0%" },
          { label: "Orders / Month", ref: ordersRef, initial: "1,240" },
          { label: "Calls Answered", ref: callsRef, initial: "62%" },
        ].map((s) => (
          <div
            key={s.label}
            className={`rounded-2xl border border-white/15 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl ${compact ? "px-3 py-3 sm:px-4 sm:py-4" : "px-5 py-5"}`}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/45 sm:text-[11px]">
              {s.label}
            </p>
            <p className={`mt-2 font-medium tracking-tight text-white ${compact ? "text-xl sm:text-3xl" : "text-3xl sm:text-5xl"}`}>
              <span ref={s.ref}>{s.initial}</span>
            </p>
          </div>
        ))}
      </div>
      <div className={`rounded-2xl border border-white/15 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl ${compact ? "mt-2 p-2 sm:mt-3 sm:p-4" : "mt-4 p-4 sm:p-6"}`}>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 px-1 pb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50">
          <span className="flex items-center gap-2">
            <span className="inline-block h-[3px] w-7 rounded-full bg-gradient-to-r from-indigo-400 via-pink-500 to-orange-400" />
            With Yantra
          </span>
          <span className="flex items-center gap-2">
            <span className="inline-block h-[3px] w-7 rounded-full bg-white/35" />
            Without
          </span>
          <span className="ml-auto hidden sm:inline">Indexed sales · Month 1 = 100</span>
        </div>
        <canvas className="block max-w-full" ref={canvasRef} aria-label="Illustrative graph showing sales growth after Yantra goes live, compared with staying flat without it" role="img" />
      </div>
    </div>
  );
}
