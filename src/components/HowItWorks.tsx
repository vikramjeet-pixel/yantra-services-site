"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const LAYERS = [
  {
    n: "Layer 1",
    title: "Customer Call / WhatsApp",
    bold: "Your customer reaches out.",
    body: "A call, a WhatsApp message, a booking — at any hour, in any language.",
    side: "left",
    row: "lg:row-start-4",
    surface:
      "bg-[linear-gradient(135deg,rgba(30,27,75,0.92),rgba(12,12,20,0.96))]",
    pattern:
      "bg-[radial-gradient(circle,rgba(129,140,248,0.5)_1.2px,transparent_1.3px)] bg-[size:14px_14px]",
    glyph: "☎",
    short: "Call / WhatsApp",
    chipTop: "71%",
  },
  {
    n: "Layer 2",
    title: "Yantra Agent Answers",
    bold: "The agent picks up in seconds.",
    body: "It greets them in their own language and understands what they need.",
    side: "right",
    row: "lg:row-start-3",
    surface:
      "bg-[linear-gradient(135deg,rgba(88,28,135,0.88),rgba(24,10,40,0.96))]",
    pattern:
      "bg-[linear-gradient(rgba(167,139,250,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(167,139,250,0.35)_1px,transparent_1px)] bg-[size:22px_22px]",
    glyph: "✦",
    short: "Agent Answers",
    chipTop: "57%",
  },
  {
    n: "Layer 3",
    title: "Order Booked & Logged",
    bold: "The order is done and saved.",
    body: "Confirmed with the customer and written straight into your sheet or system.",
    side: "left",
    row: "lg:row-start-2",
    surface:
      "bg-[linear-gradient(135deg,rgba(157,23,77,0.82),rgba(40,8,28,0.96))]",
    pattern:
      "bg-[radial-gradient(circle,rgba(244,114,182,0.55)_1.6px,transparent_1.7px)] bg-[size:18px_18px]",
    glyph: "✓",
    short: "Order Booked",
    chipTop: "43%",
  },
  {
    n: "Layer 4",
    title: "Owner Summary",
    bold: "You just see the result.",
    body: "A short summary lands with you — what came in, what was booked, what needs you.",
    side: "right",
    row: "lg:row-start-1",
    surface:
      "bg-[linear-gradient(135deg,rgba(255,255,255,0.94),rgba(203,213,225,0.9))]",
    pattern: "",
    glyph: "≡",
    short: "Owner Summary",
    chipTop: "29%",
  },
] as const;

export default function HowItWorks() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!root.current) return;

    // Connector lines: measured live so each line runs from the card edge
    // to the actual tip of its plate (plates move with spread + float).
    const grid = root.current.querySelector<HTMLElement>("[data-how-grid]");
    const svg = root.current.querySelector<SVGSVGElement>("[data-connectors]");
    let raf = 0;
    let visible = false;
    const drawConnectors = () => {
      if (!grid || !svg) return;
      const g = grid.getBoundingClientRect();
      svg.setAttribute("viewBox", `0 0 ${g.width} ${g.height}`);
      const cards = grid.querySelectorAll<HTMLElement>("[data-layer-card]");
      const plates = grid.querySelectorAll<HTMLElement>("[data-plate]");
      cards.forEach((card, i) => {
        const plate = plates[i];
        const line = svg.querySelector<SVGPolylineElement>(`[data-line="${i}"]`);
        const dot = svg.querySelector<SVGCircleElement>(`[data-dot="${i}"]`);
        if (!plate || !line || !dot) return;
        const c = card.getBoundingClientRect();
        const p = plate.getBoundingClientRect();
        const left = card.dataset.layerCard === "left";
        const x1 = (left ? c.right : c.left) - g.left;
        const y1 = c.top + c.height / 2 - g.top;
        // Diamond plate tip = side midpoint of its bounding box.
        const x2 = (left ? p.left : p.right) - g.left;
        const y2 = p.top + p.height / 2 - g.top;
        const midX = x1 + (x2 - x1) * 0.45;
        line.setAttribute("points", `${x1},${y1} ${midX},${y1} ${x2},${y2}`);
        dot.setAttribute("cx", `${x2}`);
        dot.setAttribute("cy", `${y2}`);
      });
    };
    const loop = () => {
      drawConnectors();
      if (visible) raf = requestAnimationFrame(loop);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        cancelAnimationFrame(raf);
        if (visible) loop();
        else drawConnectors();
      },
      { rootMargin: "120px" },
    );
    if (grid) io.observe(grid);
    drawConnectors();
    window.addEventListener("resize", drawConnectors);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return () => {
        io.disconnect();
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", drawConnectors);
      };
    }
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const state = { spread: 8 };
      const stack = root.current?.querySelector<HTMLElement>("[data-stack]");
      const apply = () =>
        stack?.style.setProperty("--spread", `${state.spread}px`);
      apply();
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=115%",
          scrub: 0.7,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
        },
      });
      // 1) Logo outline in frame
      tl.set("[data-intro]", { opacity: 1 })
        .set("[data-layer-card]", { opacity: 0 })
        .set("[data-mobile-labels], [data-mobile-mini]", { opacity: 0, y: 16 })
        .fromTo("[data-stack]",
          { rotationX: 18, rotationZ: -14, scale: 0.72, opacity: 0 },
          { rotationX: 56, rotationZ: -45, scale: 1, opacity: 1, duration: 1.6 }, 0.9)
        // 2) Outline fills with gradient light
        .to("[data-logo-fill]", { opacity: 1, duration: 0.8 }, 0.15)
        .to("[data-intro-frame]", {
          scale: 1.35,
          borderColor: "rgba(255,255,255,0.55)",
          boxShadow: "0 0 90px rgba(236,72,153,0.45), inset 0 0 60px rgba(99,102,241,0.25)",
          duration: 0.8,
        }, 0.15)
        // 3) Frame expands/fades as plate tilts isometric
        .to("[data-intro]", { opacity: 0, scale: 1.12, duration: 0.7 }, 0.95)
        // 4) Layers separate
        .to(state, { spread: 48, duration: 1.1, onUpdate: apply }, 1.5)
        // 5) Cards / mobile labels appear
        .to("[data-layer-card]", { opacity: 1, duration: 0.7, stagger: 0.12 }, 2.0)
        .to("[data-mobile-labels], [data-mobile-mini]",
          { opacity: 1, y: 0, duration: 0.7, stagger: 0.12 }, 2.0);
      // Card slide direction (desktop), tied to same timeline
      gsap.utils.toArray<HTMLElement>("[data-layer-card]").forEach((card, i) => {
        const fromLeft = card.dataset.layerCard === "left";
        tl.fromTo(card, { x: fromLeft ? -48 : 48 }, { x: 0, duration: 0.7 }, 2.0 + i * 0.12);
      });
    }, root);
    return () => {
      ctx.revert();
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", drawConnectors);
    };
  }, []);

  return (
    <section
      ref={root}
      id="how"
      className="relative mx-auto flex min-h-svh max-w-[1600px] scroll-mt-28 flex-col justify-center overflow-hidden px-5 pb-10 pt-24 sm:px-12 lg:h-svh lg:px-16 lg:pb-8 lg:pt-24 xl:px-24"
    >
      <p className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-white/50" data-reveal>
        ( How It Works )
      </p>
      <h2
        className="mt-3 max-w-3xl text-[2rem] font-medium leading-[1.04] tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl"
        data-split
      >
        Four Layers. Zero Missed Orders.
      </h2>
      <p className="mt-3 hidden max-w-2xl text-base leading-relaxed text-white/55 sm:block" data-reveal>
        Every call and message travels up the stack on its own — you only
        see the summary at the top.
      </p>

      <div data-how-grid className="relative mt-4 grid min-h-0 flex-1 items-center gap-4 lg:mt-2 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:grid-rows-[repeat(4,minmax(0,1fr))] lg:gap-x-12 lg:gap-y-3">
        {/* Pinned intro: logo outline fills, then becomes the top plate */}
        <div data-intro className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center opacity-0" aria-hidden="true">
          <div data-intro-frame className="relative flex h-48 w-48 items-center justify-center rounded-[28px] border border-white/25 bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_30px_80px_rgba(0,0,0,0.5)] backdrop-blur-xl sm:h-56 sm:w-56">
            <span className="absolute left-4 top-3 font-mono text-xs text-white/40">+</span>
            <span className="absolute right-4 top-3 font-mono text-xs text-white/40">+</span>
            <span className="absolute bottom-3 left-4 font-mono text-xs text-white/40">+</span>
            <span className="absolute bottom-3 right-4 font-mono text-xs text-white/40">+</span>
            <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
              <defs>
                <linearGradient id="yantra-fill" x1="0" y1="120" x2="120" y2="0">
                  <stop offset="0%" stopColor="#f97316" />
                  <stop offset="50%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
              </defs>
              <g data-logo-outline stroke="url(#yantra-fill)" strokeWidth="2.5">
                <rect x="22" y="34" width="18" height="62" rx="3" fill="none" />
                <rect x="51" y="52" width="18" height="44" rx="3" fill="none" />
                <rect x="80" y="16" width="18" height="80" rx="3" fill="none" />
              </g>
              <g data-logo-fill opacity="0">
                <rect x="22" y="34" width="18" height="62" rx="3" fill="#fff" />
                <rect x="51" y="52" width="18" height="44" rx="3" fill="rgba(255,255,255,0.55)" />
                <rect x="80" y="16" width="18" height="80" rx="3" fill="url(#yantra-fill)" />
              </g>
            </svg>
          </div>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.34em] text-white/60">
            Scroll To Continue
          </p>
          <span className="mt-3 block h-8 w-px bg-gradient-to-b from-white/60 to-transparent" />
        </div>

        {/* Isometric layered stack */}
        <div
          className="relative mx-auto flex h-[340px] w-full max-w-[460px] items-center justify-start pl-1 sm:h-[400px] sm:justify-center lg:col-start-2 lg:row-span-4 lg:h-full lg:max-h-[560px] lg:w-[400px] lg:max-w-none lg:pl-0"
          aria-hidden="true"
        >
          <div className="absolute h-72 w-72 rounded-full bg-violet-600/25 blur-[90px]" />
          <div className="absolute h-48 w-48 translate-y-24 rounded-full bg-orange-500/15 blur-[70px]" />
          <div className="how-float relative" style={{ perspective: "1300px" }}>
            <div
              data-stack
              className="relative aspect-square w-[min(50vw,220px)] sm:w-[300px] lg:w-[min(23vw,290px)]"
              style={
                {
                  "--spread": "48px",
                  transformStyle: "preserve-3d",
                  transform: "rotateX(56deg) rotateZ(-45deg)",
                } as React.CSSProperties
              }
            >
              {LAYERS.map((layer, i) => (
                <div
                  key={layer.n}
                  data-plate
                  className={`absolute inset-0 overflow-hidden rounded-[22px] border ${
                    i === 3 ? "border-white/70" : "border-white/25"
                  } ${layer.surface} shadow-[0_30px_60px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.35)]`}
                  style={{
                    transform: `translateZ(calc(var(--spread) * ${i}))`,
                  }}
                >
                  <div className={`absolute inset-0 opacity-70 ${layer.pattern}`} />
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.07] to-white/[0.18]" />
                  <span
                    className={`absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl text-xl ${
                      i === 3
                        ? "bg-black/85 text-white"
                        : "border border-white/25 bg-white/10 text-white"
                    }`}
                  >
                    {layer.glyph}
                  </span>
                  {i === 3 && (
                    <span className="absolute bottom-6 left-6 flex items-end gap-2">
                      <span className="block h-5 w-9 rounded-sm bg-black/70" />
                      <span className="block h-9 w-9 rounded-sm bg-black/80" />
                      <span className="block h-14 w-9 rounded-sm bg-gradient-to-t from-orange-500 to-pink-500" />
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

        {/* Mobile: white label chips beside each plate, same screen */}
        <div data-mobile-labels className="pointer-events-none absolute inset-0 lg:hidden" aria-hidden="true">
          {LAYERS.map((layer) => (
            <div
              key={layer.n}
              className="absolute right-0 flex -translate-y-1/2 items-center"
              style={{ top: layer.chipTop }}
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.95)]" />
              <span className="h-px w-5 shrink-0 bg-white/50 sm:w-10" />
              <span className="whitespace-nowrap rounded-sm bg-white px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-black">
                {layer.n} - {layer.short}
              </span>
            </div>
          ))}
        </div>
        </div>

        {/* Layer cards */}
        {LAYERS.map((layer) => (
          <article
            key={layer.n}
            data-layer-card={layer.side}
            className={`relative hidden max-h-full w-full max-w-[350px] self-center overflow-hidden rounded-2xl border border-white/15 lg:block bg-white/[0.05] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl transition duration-500 hover:border-white/30 ${
              layer.side === "left" ? "lg:col-start-1 lg:justify-self-start" : "lg:col-start-3 lg:justify-self-end"
            } ${layer.row}`}
          >
            <div className="flex items-center justify-between gap-4">
              <span className="rounded-sm bg-white px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-black">
                {layer.n}
              </span>
              <h3 className="text-right font-mono text-sm font-medium tracking-wide text-white sm:text-base">
                {layer.title}
              </h3>
            </div>
            <p className="mt-3 text-base font-medium leading-snug text-white">
              {layer.bold}
            </p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-white/60">
              {layer.body}
            </p>
          </article>
        ))}

        {/* Mobile: compact descriptions directly under labelled stack */}
        <div data-mobile-mini className="grid grid-cols-2 gap-3 lg:hidden">
          {LAYERS.map((layer) => (
            <div key={layer.n} className="rounded-xl border border-white/15 bg-white/[0.05] p-3.5 backdrop-blur-xl">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-white/50">{layer.n}</p>
              <p className="mt-1.5 text-[13px] font-medium leading-snug text-white">{layer.bold}</p>
            </div>
          ))}
        </div>

        {/* Measured connector lines: card edge -> plate tip (desktop) */}
        <svg
          data-connectors
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] hidden h-full w-full lg:block"
          fill="none"
        >
          {LAYERS.map((layer, i) => (
            <g key={layer.n}>
              <polyline
                data-line={i}
                stroke="rgba(255,255,255,0.38)"
                strokeWidth="1"
                strokeLinejoin="round"
              />
              <circle
                data-dot={i}
                r="4"
                fill="#fff"
                style={{ filter: "drop-shadow(0 0 6px rgba(255,255,255,0.95))" }}
              />
            </g>
          ))}
        </svg>
      </div>
    </section>
  );
}
