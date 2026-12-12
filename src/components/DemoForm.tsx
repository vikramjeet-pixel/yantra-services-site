"use client";

import { useState } from "react";
import { services } from "@/lib/content";

type State = "idle" | "sending" | "done" | "error";

export default function DemoForm() {
  const [state, setState] = useState<State>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError("");
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setState("done");
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  }

  if (state === "done") {
    return (
      <div className="rounded-3xl border border-violet-400/40 bg-violet-500/10 p-8 text-center" role="status">
        <p className="text-2xl font-bold text-white">Request received.</p>
        <p className="mt-2 text-white/60">
          Thank you — we&apos;ll get back to you to arrange your free demo.
        </p>
      </div>
    );
  }

  const inputCls =
    "w-full rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 backdrop-blur text-white placeholder:text-white/30 outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-500/30 [&>option]:bg-[#101418]";

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" noValidate={false}>
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-white/75">Your name</label>
        <input id="name" name="name" required autoComplete="name" className={inputCls} placeholder="Jane Smith" />
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-white/75">Work email</label>
        <input id="email" name="email" type="email" required autoComplete="email" className={inputCls} placeholder="jane@company.com" />
      </div>
      <div>
        <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-white/75">Business name</label>
        <input id="company" name="company" required autoComplete="organization" className={inputCls} placeholder="Smith's Bakery" />
      </div>
      <div>
        <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-white/75">What do you need?</label>
        <select id="service" name="service" required defaultValue="" className={`${inputCls} `}>
          <option value="" disabled>Choose one</option>
          {services.map((s) => (
            <option key={s.id} value={s.title}>{s.title}</option>
          ))}
          <option value="Not sure yet">Not sure yet — advise me</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-white/75">
          What problem should the demo solve?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className={inputCls}
          placeholder="e.g. We miss calls every evening and lose orders. Our customers speak many different languages."
        />
      </div>
      {/* Honeypot for bots */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {state === "error" && (
        <p className="text-sm text-red-400 sm:col-span-2" role="alert">{error}</p>
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        className="rounded-full rounded-lg bg-white px-8 py-4 font-mono text-sm font-bold uppercase tracking-[0.14em] text-black transition hover:bg-white/85 disabled:opacity-60 sm:col-span-2"
      >
        {state === "sending" ? "Sending…" : "Request my free demo"}
      </button>
      <p className="text-center text-sm text-white/45 sm:col-span-2">
        No commitment. We build the demo first — you decide after you see it work.
      </p>
    </form>
  );
}
