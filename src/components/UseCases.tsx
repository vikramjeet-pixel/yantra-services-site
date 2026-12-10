"use client";

import { useState } from "react";
import { useCases } from "@/lib/content";

export default function UseCases() {
  const [active, setActive] = useState(0);
  const uc = useCases[active];

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Use cases by business type">
        {useCases.map((u, i) => (
          <button
            key={u.id}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              i === active
                ? "border-amber-500 bg-amber-500 text-black"
                : "border-white/15 bg-white/[0.03] text-white/60 hover:border-amber-500/60 hover:text-white"
            }`}
          >
            {u.label}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-2" role="tabpanel">
        <div>
          <h3 className="font-display text-3xl font-bold leading-tight text-white sm:text-4xl">{uc.title}</h3>
          <p className="mt-5 text-lg leading-relaxed text-white/60">{uc.body}</p>
        </div>
        <ol className="space-y-3">
          {uc.flow.map((step, i) => (
            <li
              key={step}
              className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-500/15 font-mono text-sm font-bold text-amber-400">
                {i + 1}
              </span>
              <span className="text-white/85">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
