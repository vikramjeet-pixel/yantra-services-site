"use client";

import { useEffect, useRef, useState } from "react";

const CASES = [
  {
    id: "whatsapp",
    label: "WhatsApp Agent",
    business: "Restaurant Group · Example Scenario",
    metric: "+38% WhatsApp Orders.",
    body: "A WhatsApp agent answers every message in seconds, takes the order, confirms it and sends reminders. The chats that used to sit unanswered through the dinner rush now turn into orders — without adding a single staff member.",
    points: ["Replies in under 10 seconds", "Orders logged automatically", "Repeat customers re-order in one tap"],
    tint: "from-orange-500/70 via-pink-500/40 to-transparent",
    dot: "rgba(249,115,22,0.55)",
  },
  {
    id: "voice",
    label: "Voice Agent",
    business: "Supermarket · Example Scenario",
    metric: "Missed Calls, Near Zero.",
    body: "A voice agent answers in the caller's own language — English, Hindi or Punjabi — takes the order and chases suppliers for delivery times. Evenings, weekends and 2am: covered. The phone stops being a leak.",
    points: ["Every call answered, 24/7", "Orders in the caller's language", "Suppliers chased automatically"],
    tint: "from-violet-500/70 via-indigo-500/40 to-transparent",
    dot: "rgba(139,92,246,0.55)",
  },
  {
    id: "automation",
    label: "Automation",
    business: "Retail Operations · Example Scenario",
    metric: "2 Hours → ~1 Minute.",
    body: "Sales data pulls itself from store software into Google Sheets, PDFs parsed by AI. The two-hour copy-paste job that ate every afternoon now happens on its own — this one is a real build, in daily use.",
    points: ["Data syncs itself", "PDFs read by AI", "Team alerted only when needed"],
    tint: "from-teal-400/60 via-emerald-500/35 to-transparent",
    dot: "rgba(45,212,191,0.5)",
  },
] as const;

export default function CaseStudies() {
  const [active, setActive] = useState(0);
  const paused = useRef(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (!paused.current) setActive((a) => (a + 1) % CASES.length);
    }, 5200);
    return () => clearInterval(id);
  }, []);
  return (
    <div>
      <div
        className="flex flex-col gap-3 lg:h-[520px] lg:flex-row"
        onMouseEnter={() => (paused.current = true)}
        onMouseLeave={() => (paused.current = false)}
        onFocus={() => (paused.current = true)}
        onBlur={() => (paused.current = false)}
      >
        {CASES.map((c, i) => {
          const open = i === active;
          return (
            <article
              key={c.id}
              className={`relative overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0d] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                open ? "lg:flex-[3.2]" : "lg:flex-[0.55]"
              }`}
            >
              <div
                className={`halftone pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b ${c.tint}`}
                style={{ ["--dot" as string]: c.dot }}
                aria-hidden="true"
              />
              <button
                onClick={() => setActive(i)}
                aria-expanded={open}
                className="relative flex w-full items-center justify-between gap-4 px-6 py-5 text-left lg:absolute lg:inset-x-0 lg:top-0 lg:px-7 lg:py-7"
              >
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-white/70">
                  {c.label}
                </span>
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 text-lg text-white transition-transform duration-500 ${
                    open ? "rotate-45" : ""
                  }`}
                  aria-hidden="true"
                >
                  +
                </span>
              </button>
              <div
                className={`relative px-6 pb-8 transition-opacity duration-500 lg:absolute lg:inset-x-0 lg:bottom-0 lg:px-8 lg:pb-9 ${
                  open ? "opacity-100 delay-200" : "hidden opacity-0 lg:block lg:pointer-events-none"
                }`}
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">{c.business}</p>
                <h3 className="mt-3 max-w-md text-4xl font-medium leading-[1.05] tracking-tight text-white sm:text-5xl">
                  {c.metric}
                </h3>
                <p className="mt-4 max-w-lg leading-relaxed text-white/60">{c.body}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {c.points.map((p) => (
                    <li
                      key={p}
                      className="rounded-md border border-white/12 bg-black/50 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-white/75"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
      <p className="mt-5 text-sm text-white/40">
        Example scenarios showing what these systems do — the automation result is a real build in
        daily use. Your demo is measured on your own business.
      </p>
    </div>
  );
}
