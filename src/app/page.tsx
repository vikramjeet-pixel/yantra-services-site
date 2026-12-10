import AsciiCanvas from "@/components/AsciiCanvas";
import DemoForm from "@/components/DemoForm";
import ScrollFx from "@/components/ScrollFx";
import UseCases from "@/components/UseCases";
import { brand } from "@/config/brand";
import { beforeAfter, builds, dayAfter, dayBefore, faqs, processSteps, services } from "@/lib/content";

const INK = "text-[#101418]";
const MUTED = "text-black/60";
const EYEBROW = "font-mono text-xs font-semibold uppercase tracking-[0.22em] text-amber-700";

function CtaButton({ href = "#demo", children }: { href?: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-full bg-[#101418] px-7 py-3.5 text-base font-semibold text-white shadow-[0_10px_30px_rgba(16,20,24,0.22)] transition hover:-translate-y-0.5 hover:bg-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
    >
      {children}
      <span aria-hidden="true">→</span>
    </a>
  );
}

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <ScrollFx />

      {/* ---------- Nav ---------- */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/[0.06] bg-[#fbfaf7]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <a href="#top" className={`font-display text-xl font-bold tracking-tight ${INK}`}>
            {brand.name}
            <span className="text-amber-600">.</span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-black/65 md:flex" aria-label="Main">
            <a href="#services" className="transition hover:text-black">Services</a>
            <a href="#use-cases" className="transition hover:text-black">Use cases</a>
            <a href="#builds" className="transition hover:text-black">Real builds</a>
            <a href="#process" className="transition hover:text-black">Process</a>
            <a href="#faq" className="transition hover:text-black">FAQ</a>
          </nav>
          <a
            href="#demo"
            className="rounded-full bg-[#101418] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-black"
          >
            {brand.cta.primary}
          </a>
        </div>
      </header>

      {/* ---------- Chapter 1: Hero ---------- */}
      <section id="top" className="relative">
        <div className="absolute inset-0" aria-hidden="true">
          <AsciiCanvas className="h-full w-full" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#fbfaf7]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-5 pb-24 pt-36 sm:px-8 sm:pt-44">
          <p className={EYEBROW} data-reveal>AI agents · Automations · Websites</p>
          <h1
            className={`mt-6 max-w-4xl font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl lg:text-[5.4rem] ${INK}`}
            data-reveal
          >
            Your business,
            <br />
            running <span className="text-amber-600">itself.</span>
          </h1>
          <p className={`mt-7 max-w-2xl text-xl leading-relaxed sm:text-2xl ${MUTED}`} data-reveal>
            {brand.name} builds {brand.tagline.charAt(0).toLowerCase() + brand.tagline.slice(1)} Voice
            agents that answer every call, WhatsApp agents that take orders, and automations that delete
            the manual work — for businesses anywhere in the world.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4" data-reveal>
            <CtaButton>{brand.cta.primary}</CtaButton>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-full border border-black/15 bg-white px-7 py-3.5 text-base font-semibold text-[#101418] transition hover:border-black/40"
            >
              {brand.cta.secondary}
            </a>
          </div>
          <p className="mt-6 text-sm font-medium text-black/45" data-reveal>
            Free demo first · English · Hindi · Punjabi · Worldwide
          </p>
        </div>
      </section>

      {/* ---------- Chapter 2: The problem ---------- */}
      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <p className={EYEBROW} data-reveal>The problem</p>
        <h2 className={`mt-5 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl ${INK}`} data-reveal>
          You&apos;re losing money in the gaps.
        </h2>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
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
          ].map((c) => (
            <article
              key={c.title}
              data-reveal
              className="rounded-[1.75rem] border border-black/[0.06] bg-white p-8 shadow-[0_4px_30px_rgba(16,20,24,0.06)]"
            >
              <h3 className={`font-display text-2xl font-bold ${INK}`}>{c.title}</h3>
              <p className={`mt-3 leading-relaxed ${MUTED}`}>{c.body}</p>
            </article>
          ))}
        </div>
        <p className={`mt-16 max-w-3xl font-display text-3xl font-semibold leading-snug sm:text-4xl ${INK}`} data-reveal>
          The businesses that win won&apos;t hire more people for this.
          <span className="text-amber-600"> They&apos;ll automate it.</span>
        </p>
      </section>


      {/* ---------- Story: a day before ---------- */}
      <section className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 sm:pb-32">
        <p className={EYEBROW} data-reveal>One ordinary day, before</p>
        <h2 className={`mt-5 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl ${INK}`} data-reveal>
          This is where the money leaks.
        </h2>
        <div className="mt-14 space-y-0">
          {dayBefore.map((d) => (
            <div key={d.time} data-reveal className="grid gap-2 border-t border-black/[0.08] py-6 sm:grid-cols-[140px_1fr] sm:gap-8">
              <span className="font-mono text-sm font-bold text-amber-700">{d.time}</span>
              <p className="max-w-3xl text-lg leading-relaxed text-black/70">{d.text}</p>
            </div>
          ))}
        </div>
        <p className={`mt-10 max-w-3xl text-lg ${MUTED}`} data-reveal>
          None of these customers complained. They just quietly bought from someone else.
          Every service below exists to plug one of these leaks.
        </p>
      </section>

      {/* ---------- Chapter 3: Reveal ---------- */}
      <section className="bg-[#101418] py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-amber-400" data-reveal>
            Introducing
          </p>
          <p className="mt-6 font-display text-6xl font-bold tracking-tight text-white sm:text-8xl" data-reveal>
            {brand.name}
            <span className="text-amber-500">.</span>
          </p>
          <p className="mx-auto mt-6 max-w-2xl text-xl leading-relaxed text-white/65" data-reveal>
            One builder for the systems that run your operations — calls answered, orders taken,
            paperwork processed, follow-ups sent. While you sleep.
          </p>
          <div className="mt-10" data-reveal>
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-7 py-3.5 text-base font-bold text-black transition hover:-translate-y-0.5 hover:bg-amber-400"
            >
              {brand.cta.primary} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* ---------- Chapter 4: Services ---------- */}
      <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
        <p className={EYEBROW} data-reveal>What we build</p>
        <h2 className={`mt-5 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl ${INK}`} data-reveal>
          Six ways your business runs itself.
        </h2>
        <div className="mt-14 space-y-5">
          {services.map((s) => (
            <article
              key={s.id}
              data-reveal
              className="grid gap-6 rounded-[1.75rem] border border-black/[0.06] bg-white p-8 shadow-[0_4px_30px_rgba(16,20,24,0.06)] transition hover:shadow-[0_10px_44px_rgba(16,20,24,0.10)] sm:p-10 lg:grid-cols-[auto_1fr_1fr]"
            >
              <span className="font-display text-5xl font-bold text-amber-600/90">{s.index}</span>
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-black/45">{s.title}</p>
                <h3 className={`mt-2 font-display text-3xl font-bold leading-tight ${INK}`}>{s.headline}</h3>
                <p className={`mt-3 leading-relaxed ${MUTED}`}>{s.body}</p>
                <p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-900">{s.whyPays}</p>
              </div>
              <ul className="grid content-start gap-2.5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 rounded-xl bg-[#fbfaf7] px-4 py-3 text-sm font-medium text-black/75">
                    <span className="mt-0.5 text-amber-600" aria-hidden="true">✓</span>
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Chapter 5: Use cases ---------- */}
      <section id="use-cases" className="scroll-mt-24 bg-[#f4f1ea] py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className={EYEBROW} data-reveal>Use cases</p>
          <h2 className={`mt-5 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl ${INK}`} data-reveal>
            Built for businesses like yours.
          </h2>
          <div className="mt-12" data-reveal>
            <UseCases />
          </div>
        </div>
      </section>

      {/* ---------- Chapter 6: Real builds / proof ---------- */}
      <section id="builds" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
        <p className={EYEBROW} data-reveal>Real builds</p>
        <h2 className={`mt-5 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl ${INK}`} data-reveal>
          Not slides. Systems in daily use.
        </h2>
        <p className={`mt-5 max-w-2xl text-lg ${MUTED}`} data-reveal>
          Built for a UK supermarket group and used by real teams every day.
        </p>
        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {builds.map((b) => (
            <article
              key={b.title}
              data-reveal
              className="rounded-[1.75rem] border border-black/[0.06] bg-white p-8 shadow-[0_4px_30px_rgba(16,20,24,0.06)]"
            >
              <p className="font-display text-3xl font-bold text-amber-600">{b.metric}</p>
              <h3 className={`mt-3 font-display text-2xl font-bold ${INK}`}>{b.title}</h3>
              <p className={`mt-2.5 leading-relaxed ${MUTED}`}>{b.body}</p>
            </article>
          ))}
        </div>

        <div
          data-reveal
          className="mt-5 flex flex-col items-start gap-6 rounded-[1.75rem] bg-[#101418] p-8 sm:p-10 md:flex-row md:items-center"
        >
          <div
            className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-amber-500 font-display text-2xl font-bold text-black"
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


      {/* ---------- Story: before / after + a day after ---------- */}
      <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <p className={EYEBROW} data-reveal>Before / after</p>
        <h2 className={`mt-5 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl ${INK}`} data-reveal>
          Same business. Same team. No leaks.
        </h2>
        <div data-reveal className="mt-14 overflow-hidden rounded-[1.75rem] border border-black/[0.06] bg-white shadow-[0_4px_30px_rgba(16,20,24,0.06)]">
          <div className="grid grid-cols-[1fr_1fr_1fr] gap-4 border-b border-black/[0.08] bg-[#f4f1ea] px-6 py-4 font-mono text-xs font-bold uppercase tracking-[0.14em] text-black/55 max-sm:hidden">
            <span>The leak</span><span>Before</span><span className="text-amber-700">After</span>
          </div>
          {beforeAfter.map((r) => (
            <div key={r.leak} className="grid gap-2 border-b border-black/[0.06] px-6 py-5 last:border-0 sm:grid-cols-3 sm:gap-4">
              <p className="font-display font-bold text-[#101418]">{r.leak}</p>
              <p className="text-black/55"><span className="font-semibold text-black/40 sm:hidden">Before: </span>{r.before}</p>
              <p className="font-medium text-black/85"><span className="font-semibold text-amber-700 sm:hidden">After: </span>{r.after}</p>
            </div>
          ))}
        </div>

        <p className={`${EYEBROW} mt-24`} data-reveal>The same day, after</p>
        <h3 className={`mt-5 max-w-3xl font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl ${INK}`} data-reveal>
          You focus on growth. The system handles the rest.
        </h3>
        <div className="mt-12 space-y-0">
          {dayAfter.map((d) => (
            <div key={d.time} data-reveal className="grid gap-2 border-t border-black/[0.08] py-6 sm:grid-cols-[140px_1fr] sm:gap-8">
              <span className="font-mono text-sm font-bold text-amber-700">{d.time}</span>
              <p className="max-w-3xl text-lg leading-relaxed text-black/75">{d.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 text-sm text-black/45" data-reveal>
          The day above is an illustrative scenario showing how the pieces fit together — your demo is built around your actual business.
        </p>
      </section>

      {/* ---------- Chapter 7: Process ---------- */}
      <section id="process" className="scroll-mt-24 bg-[#f4f1ea] py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <p className={EYEBROW} data-reveal>How it works</p>
          <h2 className={`mt-5 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl ${INK}`} data-reveal>
            See it work before you commit.
          </h2>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((p) => (
              <article
                key={p.step}
                data-reveal
                className="rounded-[1.75rem] border border-black/[0.06] bg-white p-8 shadow-[0_4px_30px_rgba(16,20,24,0.06)]"
              >
                <p className="font-display text-4xl font-bold text-amber-600">{p.step}</p>
                <h3 className={`mt-4 font-display text-xl font-bold ${INK}`}>{p.title}</h3>
                <p className={`mt-2.5 leading-relaxed ${MUTED}`}>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Chapter 8: FAQ ---------- */}
      <section id="faq" className="mx-auto max-w-4xl scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32">
        <p className={EYEBROW} data-reveal>Questions</p>
        <h2 className={`mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl ${INK}`} data-reveal>
          Answered straight.
        </h2>
        <div className="mt-12 divide-y divide-black/[0.08] border-y border-black/[0.08]">
          {faqs.map((f) => (
            <details key={f.q} className="group py-6" data-reveal>
              <summary className={`flex cursor-pointer list-none items-center justify-between gap-4 font-display text-xl font-semibold ${INK} [&::-webkit-details-marker]:hidden`}>
                {f.q}
                <span className="text-2xl font-light text-amber-600 transition group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className={`mt-3 max-w-3xl leading-relaxed ${MUTED}`}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ---------- Chapter 9: Final CTA + form ---------- */}
      <section id="demo" className="relative scroll-mt-24 overflow-hidden bg-[#f4f1ea] py-24 sm:py-32">
        <div className="absolute inset-0 opacity-60" aria-hidden="true">
          <AsciiCanvas className="h-full w-full" />
        </div>
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
          <div className="text-center">
            <p className={EYEBROW} data-reveal>Free demo</p>
            <h2 className={`mt-5 font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl ${INK}`} data-reveal>
              Put one problem
              <br />
              on autopilot.
            </h2>
            <p className={`mx-auto mt-5 max-w-xl text-lg ${MUTED}`} data-reveal>
              Tell us what&apos;s eating your team&apos;s time. We&apos;ll build a working demo for
              your business — free, before you commit to anything.
            </p>
          </div>
          <div
            data-reveal
            className="mt-12 rounded-[2rem] border border-black/[0.06] bg-white/90 p-7 shadow-[0_16px_60px_rgba(16,20,24,0.10)] backdrop-blur sm:p-10"
          >
            <DemoForm />
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-black/[0.06]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center">
          <div>
            <p className={`font-display text-2xl font-bold ${INK}`}>
              {brand.name}
              <span className="text-amber-600">.</span>
            </p>
            <p className={`mt-1.5 text-sm ${MUTED}`}>
              {brand.tagline} {brand.founder.location} · Worldwide.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-7 gap-y-2 text-sm font-medium text-black/60" aria-label="Footer">
            <a href="#services" className="transition hover:text-black">Services</a>
            <a href="#use-cases" className="transition hover:text-black">Use cases</a>
            <a href="#builds" className="transition hover:text-black">Real builds</a>
            <a href="#demo" className="transition hover:text-black">{brand.cta.primary}</a>
          </nav>
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-10 text-sm text-black/40 sm:px-8">
          © {new Date().getFullYear()} {brand.name}. Built by {brand.founder.name}.
        </div>
      </footer>
    </main>
  );
}
