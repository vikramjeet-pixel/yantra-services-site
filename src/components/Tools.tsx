"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const TOOLS = [
  { id: "loss", label: "Loss Calculator", icon: "£" },
  { id: "agent", label: "Sample AI Agent", icon: "◉" },
  { id: "whatsapp", label: "WhatsApp Simulator", icon: "✦" },
  { id: "supplier", label: "Supplier Chase", icon: "↗" },
] as const;
type ToolId = (typeof TOOLS)[number]["id"];

const inputCls =
  "w-full rounded-lg border border-white/12 bg-white/[0.05] px-4 py-3 backdrop-blur text-white outline-none transition placeholder:text-white/30 focus:border-pink-400/60";
const labelCls = "mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-white/50";

function Slider({
  label, value, min, max, step = 1, format, onChange,
}: {
  label: string; value: number; min: number; max: number; step?: number;
  format: (v: number) => string; onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">{label}</span>
        <span className="rounded-md bg-white/[0.07] px-2.5 py-1 font-mono text-sm text-white">{format(value)}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-pink-500"
        aria-label={label}
      />
    </div>
  );
}

function LossCalculator() {
  const [calls, setCalls] = useState(25);
  const [missed, setMissed] = useState(30);
  const [order, setOrder] = useState(28);
  const [conv, setConv] = useState(45);
  const r = useMemo(() => {
    const missedMonth = calls * 30 * (missed / 100);
    const lostOrders = missedMonth * (conv / 100);
    const monthly = lostOrders * order;
    return { missedMonth, lostOrders, monthly, yearly: monthly * 12, recovered: monthly * 0.9 };
  }, [calls, missed, order, conv]);
  const gbp = (v: number) => "£" + Math.round(v).toLocaleString("en-GB");
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
      <div className="space-y-7">
        <Slider label="Calls + WhatsApps per day" value={calls} min={5} max={150} format={(v) => `${v}/day`} onChange={setCalls} />
        <Slider label="Missed or answered late" value={missed} min={5} max={80} format={(v) => `${v}%`} onChange={setMissed} />
        <Slider label="Average order value" value={order} min={5} max={150} format={(v) => `£${v}`} onChange={setOrder} />
        <Slider label="Of those, would have ordered" value={conv} min={10} max={90} format={(v) => `${v}%`} onChange={setConv} />
      </div>
      <div className="flex flex-col justify-center rounded-2xl border border-orange-400/25 bg-gradient-to-br from-orange-500/[0.12] via-pink-500/[0.08] to-indigo-500/[0.12] p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-orange-300/90">
          You are likely losing
        </p>
        <p className="mt-3 text-5xl font-medium tracking-tight text-white sm:text-7xl">{gbp(r.monthly)}</p>
        <p className="mt-2 text-lg text-white/60">
          every month — <span className="text-white">{gbp(r.yearly)} a year</span>
        </p>
        <div className="mt-8 grid grid-cols-3 gap-3 border-t border-white/10 pt-6 text-center">
          <div>
            <p className="text-2xl font-medium text-white">{Math.round(r.missedMonth)}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">Missed / month</p>
          </div>
          <div>
            <p className="text-2xl font-medium text-white">{Math.round(r.lostOrders)}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">Lost orders</p>
          </div>
          <div>
            <p className="text-2xl font-medium text-emerald-300">{gbp(r.recovered)}</p>
            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-white/45">Recoverable</p>
          </div>
        </div>
        <a href="#demo" className="mt-8 inline-flex h-12 items-center justify-center rounded-lg bg-white px-6 font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-black transition hover:bg-white/85">
          Stop The Loss — Free Demo
        </a>
        <p className="mt-4 text-xs text-white/40">Estimate based on your inputs. Your free demo measures your real numbers.</p>
      </div>
    </div>
  );
}

const SHOP_TYPES = ["Supermarket", "Restaurant / Takeaway", "Salon", "Garage", "Clinic", "Other Business"];

function SampleAgent() {
  const [name, setName] = useState("");
  const [type, setType] = useState(SHOP_TYPES[0]);
  const [lines, setLines] = useState<{ who: string; text: string }[]>([]);
  const [speaking, setSpeaking] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => {
    timers.current.forEach(clearTimeout);
    if (typeof window !== "undefined") window.speechSynthesis?.cancel();
  }, []);

  const play = () => {
    const shop = name.trim() || "Your Shop";
    const script = [
      { who: "Agent", text: `Hello, welcome to ${shop}. How can I help you today?` },
      { who: "Customer", text: type.includes("Restaurant") ? "Hi, I would like to order a chicken burger meal please." : "Hi, I would like to order 10kg flour, and could you tell me the price?" },
      { who: "Agent", text: type.includes("Restaurant")
        ? "Of course. Your chicken burger meal is confirmed and will be ready for pickup in 20 minutes. Anything else?"
        : "Of course, your order is confirmed and will be delivered tomorrow morning. Anything else I can help with?" },
      { who: "Owner", text: `📩 New order at ${shop} — confirmed by Yantra, summary sent to you.` },
    ];
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setLines([]);
    setSpeaking(true);
    script.forEach((line, i) => {
      timers.current.push(setTimeout(() => {
        setLines((prev) => [...prev, line]);
        if (line.who === "Agent" && typeof window !== "undefined" && window.speechSynthesis) {
          const u = new SpeechSynthesisUtterance(line.text);
          u.rate = 1.02;
          const voices = window.speechSynthesis.getVoices();
          u.voice = voices.find((v) => v.lang.startsWith("en-GB")) || voices[0] || null;
          window.speechSynthesis.speak(u);
        }
        if (i === script.length - 1) setSpeaking(false);
      }, 700 + i * 2600));
    });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
      <div>
        <label className={labelCls} htmlFor="shop-name">Your shop name</label>
        <input id="shop-name" className={inputCls} placeholder="e.g. FreshMart Supermarket" value={name} onChange={(e) => setName(e.target.value)} maxLength={48} />
        <label className={`${labelCls} mt-6`} htmlFor="shop-type">Type of business</label>
        <select id="shop-type" className={inputCls} value={type} onChange={(e) => setType(e.target.value)}>
          {SHOP_TYPES.map((t) => <option key={t} className="bg-neutral-900">{t}</option>)}
        </select>
        <button
          onClick={play}
          className="mt-8 inline-flex h-14 w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-indigo-500 via-pink-500 to-orange-500 px-6 font-mono text-sm font-bold uppercase tracking-[0.14em] text-white transition hover:opacity-90"
        >
          {speaking ? "● Agent Is Speaking…" : "▶ Hear Your Agent"}
        </button>
        <p className="mt-4 text-sm leading-relaxed text-white/45">
          A 20-second taste, in your browser. Your real agent answers your actual phone number,
          in any language, and sends every order straight to you.
        </p>
      </div>
      <div className="min-h-[320px] rounded-2xl border border-white/15 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl p-6 sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/50">
            {"{ Live Call — Sample }"}
          </p>
          <div className="flex items-end gap-1" aria-hidden="true">
            {[10, 18, 26, 14, 22, 12, 20].map((h, i) => (
              <span
                key={i}
                className={`w-1 rounded-full bg-gradient-to-t from-indigo-400 via-pink-400 to-orange-400 ${speaking ? "animate-pulse" : "opacity-30"}`}
                style={{ height: h, animationDelay: `${i * 110}ms` }}
              />
            ))}
          </div>
        </div>
        {lines.length === 0 ? (
          <p className="flex h-48 items-center justify-center text-center text-white/35">
            Enter your shop name and press play —<br />your agent will introduce itself.
          </p>
        ) : (
          <div className="space-y-4">
            {lines.map((l, i) => (
              <div key={i} className={l.who === "Customer" ? "flex justify-end" : "flex justify-start"}>
                <div className={`max-w-[85%] rounded-2xl px-5 py-3.5 ${
                  l.who === "Customer" ? "bg-white/[0.09] text-white"
                  : l.who === "Owner" ? "border border-emerald-400/30 bg-emerald-500/10 text-emerald-200"
                  : "bg-gradient-to-br from-indigo-500/30 via-pink-500/25 to-orange-500/25 text-white"
                }`}>
                  <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">{l.who}</p>
                  <p className="leading-relaxed">{l.text}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const WA_SCENARIOS = [
  { q: "Hi, how much is the 10kg flour?", a: "Hello! I will confirm the price for the 10kg flour right away. If you would like to order, just say the word and delivery will be tomorrow morning." },
  { q: "Do you deliver to Coventry?", a: "Yes, we deliver across Coventry. Orders over £59.99 get free delivery, usually within 2–4 working days. Want me to take your order here?" },
  { q: "When will my delivery arrive?", a: "Your order is confirmed and will be out for delivery tomorrow morning. The owner has also received a summary. Anything else, just message here." },
  { q: "Table for 4 tonight?", a: "Of course — table for 4 tonight is noted. What time suits you, and is there a name for the booking?" },
];

function WhatsAppSimulator() {
  const [picked, setPicked] = useState(0);
  const [shown, setShown] = useState("");
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const run = (i: number) => {
    setPicked(i);
    setShown("");
    setTyping(true);
    if (timer.current) clearInterval(timer.current);
    const full = WA_SCENARIOS[i].a;
    setTimeout(() => {
      setTyping(false);
      let n = 0;
      timer.current = setInterval(() => {
        n += 3;
        setShown(full.slice(0, n));
        if (n >= full.length && timer.current) clearInterval(timer.current);
      }, 24);
    }, 750);
  };
  useEffect(() => { run(0); return () => { if (timer.current) clearInterval(timer.current); }; }, []);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
      <div>
        <p className={labelCls}>Pick a customer message</p>
        <div className="space-y-3">
          {WA_SCENARIOS.map((s, i) => (
            <button
              key={s.q} onClick={() => run(i)}
              className={`w-full rounded-xl border px-5 py-4 text-left transition ${
                picked === i ? "border-pink-400/60 bg-pink-500/10 text-white" : "border-white/15 bg-white/[0.04] backdrop-blur text-white/70 hover:bg-white/[0.05]"
              }`}
            >
              “{s.q}”
            </button>
          ))}
        </div>
        <p className="mt-5 text-sm leading-relaxed text-white/45">
          Answered in seconds, in the customer&apos;s own language — while you are busy at the till.
        </p>
      </div>
      <div className="rounded-2xl border border-white/12 bg-[#0b141a] p-6 sm:p-8">
        <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.24em] text-white/50">{"{ WhatsApp — Your Business }"}</p>
        <div className="space-y-4">
          <div className="flex justify-start">
            <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-[#1f2c34] px-5 py-3.5 text-white">
              {WA_SCENARIOS[picked].q}
              <span className="ml-3 align-bottom text-[11px] text-white/40">21:47</span>
            </div>
          </div>
          <div className="flex justify-end">
            <div className="max-w-[85%] rounded-2xl rounded-tr-md bg-[#005c4b] px-5 py-3.5 text-white">
              {typing ? <span className="animate-pulse">typing…</span> : shown}
              {!typing && shown && <span className="ml-3 align-bottom text-[11px] text-white/50">21:47 ✓✓</span>}
            </div>
          </div>
        </div>
        <p className="mt-8 border-t border-white/10 pt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-emerald-300/80">
          Reply time: 3 seconds · Owner notified
        </p>
      </div>
    </div>
  );
}

function SupplierChase() {
  const [supplier, setSupplier] = useState("");
  const [item, setItem] = useState("");
  const [days, setDays] = useState(2);
  const [copied, setCopied] = useState(false);
  const msg = `Hello ${supplier.trim() || "team"}, the ${item.trim() || "delivery"} is now ${days} day${days === 1 ? "" : "s"} late and our shelves are running empty. Please confirm today — what time will the delivery arrive, and will the price stay the same? If it cannot arrive today, please tell me now so I can order elsewhere. Thank you.`;
  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
      <div>
        <label className={labelCls} htmlFor="sup-name">Supplier name</label>
        <input id="sup-name" className={inputCls} placeholder="e.g. City Wholesale" value={supplier} onChange={(e) => setSupplier(e.target.value)} maxLength={48} />
        <label className={`${labelCls} mt-6`} htmlFor="sup-item">What is late?</label>
        <input id="sup-item" className={inputCls} placeholder="e.g. Flour 10kg × 40 bags" value={item} onChange={(e) => setItem(e.target.value)} maxLength={64} />
        <div className="mt-7">
          <Slider label="Days late" value={days} min={1} max={14} format={(v) => `${v} days`} onChange={setDays} />
        </div>
      </div>
      <div className="rounded-2xl border border-white/15 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl p-6 sm:p-8">
        <p className="mb-5 font-mono text-[11px] uppercase tracking-[0.24em] text-white/50">
          {"{ The message Yantra sends for you }"}
        </p>
        <div className="rounded-2xl rounded-tr-md bg-[#005c4b] px-5 py-4 leading-relaxed text-white">{msg}</div>
        <button
          onClick={async () => {
            try { await navigator.clipboard.writeText(msg); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard unavailable */ }
          }}
          className="mt-6 inline-flex h-12 items-center rounded-lg border border-white/15 bg-white/[0.05] px-6 font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-white transition hover:bg-white/[0.1]"
        >
          {copied ? "Copied ✓" : "Copy Message"}
        </button>
        <p className="mt-5 text-sm leading-relaxed text-white/45">
          With Yantra, this chase happens automatically — every supplier, every morning,
          until the delivery is confirmed and you get the summary.
        </p>
      </div>
    </div>
  );
}

export default function Tools() {
  const [active, setActive] = useState<ToolId>("loss");
  return (
    <div>
      <div className="grid grid-cols-2 gap-2.5 lg:flex lg:flex-wrap" role="tablist" aria-label="Interactive tools">
        {TOOLS.map((t) => (
          <button
            key={t.id} role="tab" aria-selected={active === t.id} onClick={() => setActive(t.id)}
            className={`inline-flex h-12 items-center gap-2.5 rounded-lg border px-3 font-mono text-[11px] sm:px-5 sm:text-[12px] font-bold uppercase tracking-[0.14em] transition ${
              active === t.id
                ? "border-transparent bg-white text-black"
                : "border-white/15 bg-white/[0.04] backdrop-blur text-white/70 hover:bg-white/[0.06] hover:text-white"
            }`}
          >
            <span aria-hidden="true">{t.icon}</span> {t.label}
          </button>
        ))}
      </div>
      <div className="mt-6 rounded-3xl border border-white/15 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl p-5 sm:p-10">
        {active === "loss" && <LossCalculator />}
        {active === "agent" && <SampleAgent />}
        {active === "whatsapp" && <WhatsAppSimulator />}
        {active === "supplier" && <SupplierChase />}
      </div>
    </div>
  );
}
