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
      <div className="rounded-3xl border border-amber-500/40 bg-amber-50 p-8 text-center" role="status">
        <p className="font-display text-2xl font-bold text-[#101418]">Request received.</p>
        <p className="mt-2 text-black/60">
          Thank you — we&apos;ll get back to you to arrange your free demo.
        </p>
      </div>
    );
  }

  const inputCls =
    "w-full rounded-xl border border-black/12 bg-white px-4 py-3 text-[#101418] placeholder:text-black/35 outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-500/25";

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2" noValidate={false}>
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-black/75">Your name</label>
        <input id="name" name="name" required autoComplete="name" className={inputCls} placeholder="Jane Smith" />
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-black/75">Work email</label>
        <input id="email" name="email" type="email" required autoComplete="email" className={inputCls} placeholder="jane@company.com" />
      </div>
      <div>
        <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-black/75">Business name</label>
        <input id="company" name="company" required autoComplete="organization" className={inputCls} placeholder="Smith's Bakery" />
      </div>
      <div>
        <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-black/75">What do you need?</label>
        <select id="service" name="service" required defaultValue="" className={`${inputCls} `}>
          <option value="" disabled>Choose one</option>
          {services.map((s) => (
            <option key={s.id} value={s.title}>{s.title}</option>
          ))}
          <option value="Not sure yet">Not sure yet — advise me</option>
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-black/75">
          What problem should the demo solve?
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className={inputCls}
          placeholder="e.g. We miss calls every evening and lose orders. Our customers speak English and Punjabi."
        />
      </div>
      {/* Honeypot for bots */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      {state === "error" && (
        <p className="text-sm text-red-600 sm:col-span-2" role="alert">{error}</p>
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        className="rounded-full bg-[#101418] px-8 py-4 text-base font-bold text-white transition hover:bg-black disabled:opacity-60 sm:col-span-2"
      >
        {state === "sending" ? "Sending…" : "Request my free demo"}
      </button>
      <p className="text-center text-sm text-black/45 sm:col-span-2">
        No commitment. We build the demo first — you decide after you see it work.
      </p>
    </form>
  );
}
