import AsciiCanvas from "@/components/AsciiCanvas";
import DemoForm from "@/components/DemoForm";
import LiveConsole from "@/components/LiveConsole";
import ScrollFx from "@/components/ScrollFx";
import UseCases from "@/components/UseCases";
import { brand } from "@/config/brand";
import { beforeAfter, builds, dayAfter, dayBefore, faqs, processSteps, services } from "@/lib/content";

const INK = "text-white";
const MUTED = "text-white/60";
const EYEBROW = "flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.28em] text-amber-400";
const CARD =
  "rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-amber-500/40 hover:bg-white/[0.05] hover:shadow-[0_24px_70px_rgba(245,166,35,0.10)]";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className={EYEBROW} data-reveal>
      <span className="h-px w-10 bg-amber-500/70" aria-hidden="true" />
      {children}
    </p>
  );
}

function CtaButton({ href = "#demo", children }: { href?: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-7 py-3.5 text-base font-bold text-black shadow-[0_12px_40px_rgba(245,166,35,0.35)] transition hover:-translate-y-0.5 hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
    >
      {children}
      <span aria-hidden="true">→</span>
    </a>
  );
}

const TICKER = [
  "AI Voice Agents",
  "WhatsApp Agents",
  "Automations",
  "Websites & Stores",
  "Chatbots & Document AI",
  "Internal Systems",
  "English · Hindi · Punjabi",
  "24/7 — Even at 2am",
];

export default function Home() {
  return (
    <main className="overflow-x-clip bg-[#050607] text-white">
      <ScrollFx />

      {/* ---------- Nav ---------- */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.07] bg-[#050607]/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#top" className="font-display text-xl font-bold tracking-tight text-white">
            {brand.name}
            <span className="text-amber-500">.</span>
          </a>
          <nav className="hidden items-center gap-8 font-mono text-[13px] uppercase tracking-[0.14em] text-white/55 md:flex" aria-label="Main">
            <a href="#services" className="transition hover:text-amber-400">Services</a>
            <a href="#use-cases" className="transition hover:text-amber-400">Use cases</a>
            <a href="#builds" className="transition hover:text-amber-400">Real builds</a>
            <a href="#process" className="transition hover:text-amber-400">Process</a>
            <a href="#faq" className="transition hover:text-amber-400">FAQ</a>
          </nav>
          <a
            href="#demo"
            className="rounded-full bg-amber-500 px-5 py-2.5 text-sm font-bold text-black transition hover:bg-amber-400"
          >
            {brand.cta.primary}
          </a>
        </div>
      </header>

      {/* ---------- Hero ---------- */}
      <section id="top" className="relative">
        <div className="absolute inset-0 bg-grid" aria-hidden="true" />
        <div className="absolute inset-0" aria-hidden="true">
          <AsciiCanvas className="h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050607]/40 via-transparent to-[#050607]" />
        </div>
        <div
          className="animate-glow pointer-events-none absolute -top-40 right-[8%] h-[480px] w-[480px] rounded-full bg-amber-500/[0.13] blur-[130px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-20 pt-36 sm:px-8 sm:pt-44 lg:grid-cols-[1.08fr_0.92fr]">
          <div>
            <p
              className="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-white/70"
              data-reveal
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              AI agents · Automations · Websites
            </p>
            <h1
              className="mt-7 font-display text-[3.4rem] font-bold leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.6rem]"
              data-reveal
            >
              Your business,
              <br />
              running{" "}
              <span className="bg-gradient-to-r from-amber-300 via-amber-500 to-orange-600 bg-clip-text text-transparent">
                itself.
              </span>
            </h1>
            <p className={`mt-7 max-w-2xl text-xl leading-relaxed sm:text-2xl ${MUTED}`} data-reveal>
              {brand.name} builds {brand.tagline} Voice agents that answer every call, WhatsApp
              agents that take orders, and automations that delete the manual work — for businesses
              anywhere in the world.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4" data-reveal>
              <CtaButton>{brand.cta.primary}</CtaButton>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.03] px-7 py-3.5 text-base font-semibold text-white transition hover:border-amber-500/60 hover:text-amber-300"
              >
                {brand.cta.secondary}
              </a>
            </div>
            <p className="mt-6 font-mono text-[13px] uppercase tracking-[0.16em] text-white/40" data-reveal>
              Free demo first · English · Hindi · Punjabi · Worldwide
            </p>
          </div>
          <div data-reveal>
            <LiveConsole />
          </div>
        </div>

        {/* Stats strip */}
        <div className="relative border-y border-white/[0.07] bg-black/40 backdrop-blur">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-white/[0.07] px-5 sm:px-8 lg:grid-cols-4 lg:divide-x">
            {[
              ["24/7", "Calls & messages answered"],
              ["3 languages", "English · Hindi · Punjabi, auto-detected"],
              ["2 hrs → ~1 min", "Real automation, in daily use"],
              ["Worldwide", "Built in Birmingham, shipped anywhere"],
            ].map(([v, l]) => (
              <div key={l} className="px-2 py-7 lg:px-8" data-reveal>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  {v}
                </dd>
                <dd className="mt-1.5 text-sm text-white/50">{l}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Ticker */}
        <div className="relative overflow-hidden border-b border-white/[0.07] py-4" aria-hidden="true">
          <div className="animate-marquee flex w-max items-center gap-10 pr-10">
            {[...TICKER, ...TICKER].map((t, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap font-mono text-sm uppercase tracking-[0.22em] text-white/45">
                {t}
                <span className="text-amber-500">✦</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- The problem ---------- */}
      <section className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <span className="text-outline pointer-events-none absolute -top-2 right-0 select-none font-display text-[11rem] font-bold leading-none max-lg:hidden" aria-hidden="true">
          01
        </span>
        <Eyebrow>The problem</Eyebrow>
        <h2 className={`mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl ${INK}`} data-reveal>
          You&apos;re losing money in the gaps.
        </h2>
        <div className="relative mt-14 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Missed calls",
              body: "The phone rings while your team is busy. The customer doesn't leave a voicemail — they call your competitor.",
            },
            {
              title: "Manual work",
              body: "Hours every week copy-pasting between sheets, emails and systems. Work a machine should have done in a minute.",
            },
            {
              title: "Slow follow-up",
              body: "Leads go cold, quotes go unanswered, suppliers need chasing. The follow-up never happens because nobody has time.",
            },
          ].map((c, i) => (
            <article key={c.title} data-reveal className={`${CARD} group p-8`}>
              <p className="font-mono text-sm font-bold text-amber-500">0{i + 1}</p>
              <h3 className="mt-5 font-display text-2xl font-bold text-white">{c.title}</h3>
              <p className={`mt-3 leading-relaxed ${MUTED}`}>{c.body}</p>
            </article>
          ))}
        </div>
        <p className="mt-16 max-w-3xl font-display text-3xl font-semibold leading-snug sm:text-4xl" data-reveal>
          The businesses that win won&apos;t hire more people for this.
          <span className="text-amber-500"> They&apos;ll automate it.</span>
        </p>
      </section>

      {/* ---------- A day before ---------- */}
      <section className="relative border-y border-white/[0.07] bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
          <Eyebrow>One ordinary day, before</Eyebrow>
          <h2 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl" data-reveal>
            This is where the money leaks.
          </h2>
          <div className="mt-14">
            {dayBefore.map((d) => (
              <div
                key={d.time}
                data-reveal
                className="group grid gap-2 border-t border-white/[0.08] py-6 transition hover:bg-white/[0.02] sm:grid-cols-[160px_1fr] sm:gap-8 sm:px-4"
              >
                <span className="font-mono text-sm font-bold text-red-400/90">{d.time}</span>
                <p className="max-w-3xl text-lg leading-relaxed text-white/70">{d.text}</p>
              </div>
            ))}
          </div>
          <p className={`mt-10 max-w-3xl text-lg ${MUTED}`} data-reveal>
            None of these customers complained. They just quietly bought from someone else. Every
            service below exists to plug one of these leaks.
          </p>
        </div>
      </section>

      {/* ---------- Reveal ---------- */}
      <section className="relative overflow-hidden py-28 sm:py-36">
        <div className="absolute inset-0 bg-grid opacity-70" aria-hidden="true" />
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-500/[0.12] blur-[120px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-5 text-center sm:px-8">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.34em] text-amber-400" data-reveal>
            ( Introducing )
          </p>
          <p className="mt-7 font-display text-7xl font-bold tracking-tight sm:text-9xl" data-reveal>
            {brand.name}
            <span className="text-amber-500">.</span>
          </p>
          <p className="mx-auto mt-7 max-w-2xl text-xl leading-relaxed text-white/60" data-reveal>
            One builder for the systems that run your operations — calls answered, orders taken,
            paperwork processed, follow-ups sent. While you sleep.
          </p>
          <div className="mt-11" data-reveal>
            <CtaButton>{brand.cta.primary}</CtaButton>
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section id="services" className="relative mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
        <span className="text-outline pointer-events-none absolute -top-2 right-0 select-none font-display text-[11rem] font-bold leading-none max-lg:hidden" aria-hidden="true">
          02
        </span>
        <Eyebrow>What we build</Eyebrow>
        <h2 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl" data-reveal>
          Six ways your business runs itself.
        </h2>
        <div className="relative mt-14 space-y-5">
          {services.map((s) => (
            <article
              key={s.id}
              data-reveal
              className={`${CARD} grid gap-6 p-8 sm:p-10 lg:grid-cols-[auto_1fr_1fr]`}
            >
              <span className="font-display text-5xl font-bold text-amber-500/90">{s.index}</span>
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-white/45">{s.title}</p>
                <h3 className="mt-2.5 font-display text-3xl font-bold leading-tight text-white">{s.headline}</h3>
                <p className={`mt-3 leading-relaxed ${MUTED}`}>{s.body}</p>
                <p className="mt-5 rounded-2xl border border-amber-500/25 bg-amber-500/[0.07] px-4 py-3 text-sm leading-relaxed text-amber-100/90">
                  {s.whyPays}
                </p>
              </div>
              <ul className="grid content-start gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {s.points.map((p) => (
                  <li
                    key={p}
                    className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-black/40 px-4 py-3 text-sm font-medium text-white/80"
                  >
                    <span className="mt-0.5 text-amber-500" aria-hidden="true">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Use cases ---------- */}
      <section id="use-cases" className="relative scroll-mt-24 border-y border-white/[0.07] bg-white/[0.015] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Eyebrow>Use cases</Eyebrow>
          <h2 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl" data-reveal>
            Built for businesses like yours.
          </h2>
          <div className="mt-12" data-reveal>
            <UseCases />
          </div>
        </div>
      </section>

      {/* ---------- Real builds ---------- */}
      <section id="builds" className="relative mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
        <span className="text-outline pointer-events-none absolute -top-2 right-0 select-none font-display text-[11rem] font-bold leading-none max-lg:hidden" aria-hidden="true">
          03
        </span>
        <Eyebrow>Real builds</Eyebrow>
        <h2 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl" data-reveal>
          Not slides. Systems in daily use.
        </h2>
        <p className={`mt-5 max-w-2xl text-lg ${MUTED}`} data-reveal>
          Built for a UK supermarket group and used by real teams every day.
        </p>
        <div className="relative mt-14 grid gap-5 sm:grid-cols-2">
          {builds.map((b) => (
            <article key={b.title} data-reveal className={`${CARD} p-8`}>
              <p className="bg-gradient-to-r from-amber-300 to-orange-500 bg-clip-text font-display text-3xl font-bold text-transparent">
                {b.metric}
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold text-white">{b.title}</h3>
              <p className={`mt-2.5 leading-relaxed ${MUTED}`}>{b.body}</p>
            </article>
          ))}
        </div>

        <div
          data-reveal
          className="relative mt-5 flex flex-col items-start gap-6 overflow-hidden rounded-3xl border border-amber-500/25 bg-gradient-to-br from-amber-500/[0.10] via-white/[0.03] to-transparent p-8 sm:p-10 md:flex-row md:items-center"
        >
          <div
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-amber-500 font-display text-2xl font-bold text-black shadow-[0_14px_44px_rgba(245,166,35,0.4)]"
            aria-hidden="true"
          >
            VS
          </div>
          <div>
            <h3 className="font-display text-2xl font-bold text-white">
              {brand.founder.name} — {brand.founder.role}
            </h3>
            <p className="mt-2 max-w-2xl leading-relaxed text-white/65">
              Based in {brand.founder.location}, {brand.founder.reach.toLowerCase()}. I build the
              agents, automations and systems myself — you talk to the person who ships your build,
              not a sales team.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Before / after ---------- */}
      <section className="relative border-y border-white/[0.07] bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
          <Eyebrow>Before / after</Eyebrow>
          <h2 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl" data-reveal>
            Same business. Same team. No leaks.
          </h2>
          <div
            data-reveal
            className="mt-14 overflow-hidden rounded-3xl border border-white/10 bg-black/40 backdrop-blur"
          >
            <div className="grid grid-cols-3 gap-4 border-b border-white/10 bg-white/[0.04] px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white/50 max-sm:hidden">
              <span>The leak</span>
              <span>Before</span>
              <span className="text-amber-400">After</span>
            </div>
            {beforeAfter.map((r) => (
              <div
                key={r.leak}
                className="grid gap-2 border-b border-white/[0.07] px-6 py-5 transition last:border-0 hover:bg-white/[0.02] sm:grid-cols-3 sm:gap-4"
              >
                <p className="font-display font-bold text-white">{r.leak}</p>
                <p className="text-white/45">
                  <span className="font-semibold text-white/35 sm:hidden">Before: </span>
                  {r.before}
                </p>
                <p className="font-medium text-white/90">
                  <span className="font-semibold text-amber-400 sm:hidden">After: </span>
                  {r.after}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-24">
            <Eyebrow>The same day, after</Eyebrow>
          </div>
          <h3 className="mt-6 max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl" data-reveal>
            You focus on growth. The system handles the rest.
          </h3>
          <div className="mt-12">
            {dayAfter.map((d) => (
              <div
                key={d.time}
                data-reveal
                className="grid gap-2 border-t border-white/[0.08] py-6 transition hover:bg-white/[0.02] sm:grid-cols-[160px_1fr] sm:gap-8 sm:px-4"
              >
                <span className="font-mono text-sm font-bold text-emerald-400">{d.time}</span>
                <p className="max-w-3xl text-lg leading-relaxed text-white/80">{d.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-white/40" data-reveal>
            The day above is an illustrative scenario showing how the pieces fit together — your
            demo is built around your actual business.
          </p>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section id="process" className="relative mx-auto max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
        <span className="text-outline pointer-events-none absolute -top-2 right-0 select-none font-display text-[11rem] font-bold leading-none max-lg:hidden" aria-hidden="true">
          04
        </span>
        <Eyebrow>How it works</Eyebrow>
        <h2 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl" data-reveal>
          See it work before you commit.
        </h2>
        <div className="relative mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((p) => (
            <article key={p.step} data-reveal className={`${CARD} p-8`}>
              <p className="font-display text-4xl font-bold text-amber-500">{p.step}</p>
              <h3 className="mt-4 font-display text-xl font-bold text-white">{p.title}</h3>
              <p className={`mt-2.5 leading-relaxed ${MUTED}`}>{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="mx-auto max-w-4xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
        <Eyebrow>Questions</Eyebrow>
        <h2 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl" data-reveal>
          Answered straight.
        </h2>
        <div className="mt-12 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {faqs.map((f) => (
            <details key={f.q} className="group py-6" data-reveal>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-semibold text-white [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="text-2xl font-light text-amber-500 transition group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className={`mt-3 max-w-3xl leading-relaxed ${MUTED}`}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ---------- Final CTA + form ---------- */}
      <section id="demo" className="relative scroll-mt-24 overflow-hidden border-t border-white/[0.07] py-24 sm:py-32">
        <div className="absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
        <div className="absolute inset-0 opacity-70" aria-hidden="true">
          <AsciiCanvas className="h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050607] via-transparent to-[#050607]" />
        </div>
        <div
          className="pointer-events-none absolute left-1/2 top-24 h-[380px] w-[680px] -translate-x-1/2 rounded-full bg-amber-500/[0.12] blur-[120px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
          <div className="text-center">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.34em] text-amber-400" data-reveal>
              ( Free demo )
            </p>
            <h2 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl" data-reveal>
              Put one problem
              <br />
              on{" "}
              <span className="bg-gradient-to-r from-amber-300 via-amber-500 to-orange-600 bg-clip-text text-transparent">
                autopilot.
              </span>
            </h2>
            <p className={`mx-auto mt-5 max-w-xl text-lg ${MUTED}`} data-reveal>
              Tell us what&apos;s eating your team&apos;s time. We&apos;ll build a working demo for
              your business — free, before you commit to anything.
            </p>
          </div>
          <div
            data-reveal
            className="mt-12 rounded-[2rem] border border-white/12 bg-black/60 p-7 shadow-[0_30px_90px_rgba(0,0,0,0.6)] backdrop-blur-xl sm:p-10"
          >
            <DemoForm />
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="relative overflow-hidden border-t border-white/[0.07]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-2xl font-bold text-white">
              {brand.name}
              <span className="text-amber-500">.</span>
            </p>
            <p className={`mt-1.5 text-sm ${MUTED}`}>
              {brand.tagline} {brand.founder.location} · Worldwide.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-7 gap-y-2 font-mono text-[13px] uppercase tracking-[0.14em] text-white/50" aria-label="Footer">
            <a href="#services" className="transition hover:text-amber-400">Services</a>
            <a href="#use-cases" className="transition hover:text-amber-400">Use cases</a>
            <a href="#builds" className="transition hover:text-amber-400">Real builds</a>
            <a href="#demo" className="transition hover:text-amber-400">{brand.cta.primary}</a>
          </nav>
        </div>
        <p
          className="text-outline pointer-events-none select-none text-center font-display text-[19vw] font-bold leading-[0.8] tracking-tight"
          aria-hidden="true"
        >
          {brand.name.toUpperCase()}
        </p>
        <div className="mx-auto max-w-7xl px-5 pb-10 pt-6 text-sm text-white/35 sm:px-8">
          © {new Date().getFullYear()} {brand.name}. Built by {brand.founder.name}.
        </div>
      </footer>
    </main>
  );
}
