"use client";

import { useEffect, useState } from "react";

const EVENTS = [
  { time: "02:14", tag: "VOICE", text: "Inbound call answered in the caller's language → order taken, logged to sheet" },
  { time: "02:15", tag: "WHATSAPP", text: "Repeat customer messaged → order confirmed in 8 seconds" },
  { time: "02:17", tag: "AUTO", text: "Sales PDF parsed → 214 rows synced to Google Sheets" },
  { time: "02:19", tag: "VOICE", text: "Supplier chased → delivery confirmed for 7:00 am" },
  { time: "02:21", tag: "BOOKING", text: "Website booking received → calendar + reminder set" },
  { time: "02:24", tag: "FOLLOW-UP", text: "Cold quote revived on WhatsApp → customer replied" },
  { time: "02:26", tag: "DOC AI", text: "Invoice read → amounts extracted, filed automatically" },
  { time: "02:28", tag: "SYSTEM", text: "Attendance synced → owner dashboard updated" },
] as const;

export default function LiveConsole() {
  const [count, setCount] = useState(4);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setCount((c) => c + 1), 1900);
    return () => clearInterval(id);
  }, []);

  const visible = Array.from({ length: 5 }, (_, i) => EVENTS[(count - 5 + i + EVENTS.length * 10) % EVENTS.length]);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-black/60 shadow-[0_30px_90px_rgba(0,0,0,0.65)] backdrop-blur-xl">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-pink-500/20 blur-3xl" aria-hidden="true" />
      <div className="relative flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3.5 sm:px-5">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-pink-500" />
        </div>
        <p className="truncate font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">yantra · operations</p>
        <p className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Live
        </p>
      </div>
      <div className="relative space-y-3 px-4 py-5 font-mono text-[13px] leading-relaxed sm:space-y-1 sm:px-5 sm:text-sm" aria-label="Illustrative live operations feed">
        {visible.map((e, i) => (
          <p
            key={`${e.time}-${count}-${i}`}
            className="flex flex-wrap gap-x-3 gap-y-0.5 sm:flex-nowrap"
            style={{ opacity: 0.35 + (i / (visible.length - 1)) * 0.65 }}
          >
            <span className="shrink-0 text-white/35">{e.time}</span>
            <span className="shrink-0 font-bold text-cyan-300 sm:w-[86px]">{e.tag}</span>
            <span className="w-full text-white/85 sm:w-auto">{e.text}</span>
          </p>
        ))}
        <p className="pt-2 text-white/40">
          <span className="text-pink-400">›</span> agents working while you sleep
          <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-pink-400" aria-hidden="true" />
        </p>
      </div>
      <p className="relative border-t border-white/10 px-5 py-3 text-xs text-white/40">
        Illustrative feed — your demo is built around your actual business.
      </p>
    </div>
  );
}
