import AuroraBackground from "@/components/AuroraBackground";
import SalesGraph from "@/components/SalesGraph";
import CaseStudies from "@/components/CaseStudies";
import DemoForm from "@/components/DemoForm";
import LiveConsole from "@/components/LiveConsole";
import ScrollFx from "@/components/ScrollFx";
import UseCases from "@/components/UseCases";
import { brand } from "@/config/brand";
import { beforeAfter, builds, dayAfter, dayBefore, faqs, processSteps, services } from "@/lib/content";

const MUTED = "text-white/55";
const CARD =
  "spotlight relative overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0d] transition duration-500 hover:border-white/20";
const H2 = "text-4xl font-medium leading-[1.04] tracking-[-0.02em] text-white sm:text-6xl";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs font-medium uppercase tracking-[0.24em] text-white/50" data-reveal>
      ( {children} )
    </p>
  );
}

function PrimaryCta({ children }: { children: React.ReactNode }) {
  return (
    <a
      href="#demo"
      className="inline-flex h-14 items-center gap-3 rounded-lg bg-white px-7 font-mono text-sm font-bold uppercase tracking-[0.14em] text-black transition hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400"
    >
      {children}
      <span aria-hidden="true">&gt;</span>
    </a>
  );
}

function LogoMark() {
  return (
    <span
      className="relative flex h-11 w-11 shrink-0 items-end justify-center gap-[3.5px] overflow-hidden rounded-[10px] border border-white/12 bg-black/60 pb-[9px] shadow-[0_0_24px_rgba(139,92,246,0.25)]"
      aria-hidden="true"
    >
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-indigo-500/15 via-transparent to-orange-500/15" />
      <span className="relative h-[17px] w-[5px] rounded-[1.5px] bg-white" />
      <span className="relative h-[11px] w-[5px] rounded-[1.5px] bg-white/50" />
      <span className="relative h-[24px] w-[5px] rounded-[1.5px] bg-gradient-to-t from-orange-500 via-pink-500 to-indigo-500" />
    </span>
  );
}

const REVIEWS = [
  {
    quote:
      "The WhatsApp agent replies before my staff even see the message. Weekend orders stopped slipping away.",
    role: "Restaurant Owner",
    place: "London · Example",
    tint: "bg-[#0d1210]",
  },
  {
    quote:
      "It answers in Punjabi when the customer speaks Punjabi. That one thing changed how our regulars order.",
    role: "Supermarket Owner",
    place: "Birmingham · Example",
    tint: "bg-[#12100d]",
  },
  {
    quote:
      "I stopped losing jobs to missed calls. Enquiries get answered and followed up while I'm on site.",
    role: "Garage Owner",
    place: "Manchester · Example",
    tint: "bg-[#100d16]",
  },
  {
    quote:
      "Sales data used to eat my afternoons. Now it's in the sheet before I've finished my tea.",
    role: "Store Manager",
    place: "Coventry · Example",
    tint: "bg-[#0d1016]",
  },
  {
    quote:
      "Bookings, reminders, rebookings — the salon runs itself on the days we're fully booked out.",
    role: "Salon Owner",
    place: "Toronto · Example",
    tint: "bg-[#150d12]",
  },
  {
    quote:
      "Suppliers get chased without my team spending an hour on the phone. Deliveries just arrive.",
    role: "Wholesale Manager",
    place: "Dubai · Example",
    tint: "bg-[#0d1414]",
  },
] as const;

export default function Home() {
  return (
    <main className="overflow-x-clip bg-[#030304] text-white">
      <AuroraBackground />
      <ScrollFx />
      <div
        id="scroll-progress"
        className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-indigo-500 via-pink-500 to-orange-500" style={{ transform: "scaleX(0)" }}
        aria-hidden="true"
      />

      {/* ---------- Floating nav ---------- */}
      <header className="fixed inset-x-3 top-3 z-50 sm:inset-x-4 sm:top-4">
        <div className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between rounded-[10px] border border-white/10 bg-black/35 px-5 backdrop-blur-md sm:px-7">
          <a href="#top" className="flex items-center gap-3" aria-label={`${brand.name} home`}>
            <LogoMark />
            <span className="text-lg font-medium tracking-tight text-white max-sm:hidden">
              {brand.name}
            </span>
          </a>
          <nav
            className="hidden items-center gap-10 font-mono text-[13px] uppercase tracking-[0.18em] text-white/60 lg:flex"
            aria-label="Main"
          >
            {[
              ["Services", "#services"],
              ["Use Cases", "#use-cases"],
              ["Case Studies", "#case-studies"],
              ["Process", "#process"],
              ["FAQ", "#faq"],
            ].map(([label, href]) => (
              <a key={href} href={href} className="transition hover:text-white">
                {label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <a
              href="#case-studies"
              className="hidden h-11 items-center rounded-lg border border-white/12 bg-white/[0.04] px-5 font-mono text-[13px] font-medium uppercase tracking-[0.14em] text-white transition hover:bg-white/[0.08] sm:inline-flex"
            >
              See Results
            </a>
            <a
              href="#demo"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-white px-5 font-mono text-[13px] font-bold uppercase tracking-[0.14em] text-black transition hover:bg-white/85"
            >
              Free Demo <span aria-hidden="true">&gt;</span>
            </a>
          </div>
        </div>
      </header>

      {/* ---------- Hero ---------- */}
      <section id="top" className="relative flex min-h-svh flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#030304]/70 via-[#030304]/20 to-transparent" aria-hidden="true" />
        <div className="relative mx-auto grid w-full min-w-0 max-w-[1600px] items-center gap-12 px-6 pb-24 pt-32 sm:px-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-24 lg:pb-20 lg:pt-36">
          <div className="min-w-0">
          <p
            className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-white/55"
            data-reveal
          >
            <span className="inline-block h-3 w-3 rounded-[2px] bg-gradient-to-br from-indigo-500 via-pink-500 to-orange-500" aria-hidden="true" />
            AI Agents For Businesses, Worldwide
          </p>
          <h1
            className="mt-8 max-w-5xl text-[3.2rem] font-medium leading-[1.0] tracking-[-0.025em] text-white sm:text-7xl lg:text-[4.9rem] xl:text-[5.9rem]"
            data-split
          >
            Your Business,
            <br />
            Running <span className="text-sunset">Itself.</span>
          </h1>
          <p className={`mt-8 max-w-2xl text-xl leading-relaxed ${MUTED}`} data-reveal>
            {brand.name} builds {brand.tagline} Voice agents that answer every call, WhatsApp
            agents that take orders, and automations that delete the manual work.
          </p>
          <div className="mt-11 flex flex-wrap items-center gap-4" data-reveal>
            <PrimaryCta>{brand.cta.primary}</PrimaryCta>
            <a
              href="#services"
              className="inline-flex h-14 items-center gap-3 rounded-lg border border-white/12 bg-black/50 px-6 font-mono text-sm font-medium uppercase tracking-[0.14em] text-white backdrop-blur transition hover:bg-white/[0.06]"
            >
              <span className="text-white/40">$</span> see-what-we-build
            </a>
          </div>
          <p className="mt-12 font-mono text-xs uppercase tracking-[0.22em] text-white/40" data-reveal>
            English · Hindi · Punjabi — Auto-Detected &nbsp;&nbsp;|&nbsp;&nbsp; 24/7, Even At 2am
          </p>
          </div>
          <div
            className="relative w-full min-w-0 max-w-[640px] justify-self-center lg:justify-self-end"
            data-reveal
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/55">
                {"{ Sales After Yantra }"}
              </p>
              <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.24em] text-white/55">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-400" />
                </span>
                Live
              </p>
            </div>
            <SalesGraph compact />
            <p className="mt-3 px-1 text-xs text-white/45">
              Illustrative six-month scenario — your demo is measured against your actual numbers.
            </p>
          </div>
        </div>
        <p
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 font-mono text-[11px] uppercase tracking-[0.34em] text-white/40 lg:block"
          aria-hidden="true"
        >
          [ Scroll To Continue ]
        </p>
      </section>

      {/* ---------- Live operations + stats ---------- */}
      <section className="relative mx-auto max-w-[1600px] px-6 py-16 sm:px-12 lg:px-24 lg:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Live Operations</Eyebrow>
            <h2 className={`${H2} mt-6`} data-split>
              Watch The Work
              <br />
              Happen Without You.
            </h2>
            <p className={`mt-6 max-w-xl text-lg leading-relaxed ${MUTED}`} data-reveal>
              Calls answered in the caller&apos;s language. Orders confirmed on WhatsApp. Sales
              data synced, suppliers chased, follow-ups sent. This is what runs in the background
              while you run the business.
            </p>
            <dl className="mt-10 grid grid-cols-2 gap-x-5 gap-y-8 sm:gap-x-8">
              {[
                ["24/7", "Calls & Messages Answered"],
                ["3 Languages", "English · Hindi · Punjabi"],
                ["2 Hrs → ~1 Min", "Real Automation, Daily Use"],
                ["Worldwide", "Built In Birmingham, UK"],
              ].map(([v, l]) => (
                <div key={l} data-reveal>
                  <dd className="text-[1.65rem] font-medium leading-tight tracking-tight text-white sm:text-4xl">
                    {v}
                  </dd>
                  <dt className="mt-2 border-t border-dotted border-white/20 pt-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-white/45">
                    {l}
                  </dt>
                </div>
              ))}
            </dl>
          </div>
          <div data-reveal>
            <LiveConsole />
          </div>
        </div>
      </section>

      {/* ---------- The problem ---------- */}
      <section className="relative mx-auto max-w-[1600px] px-6 py-16 sm:px-12 lg:px-24 lg:py-24">
        <Eyebrow>The Problem</Eyebrow>
        <h2 className={`${H2} mt-6 max-w-3xl`} data-split>
          You&apos;re Losing Money In The Gaps.
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Missed Calls",
              body: "The phone rings while your team is busy. The customer doesn't leave a voicemail — they call your competitor.",
            },
            {
              title: "Manual Work",
              body: "Hours every week copy-pasting between sheets, emails and systems. Work a machine should have done in a minute.",
            },
            {
              title: "Slow Follow-Up",
              body: "Leads go cold, quotes go unanswered, suppliers need chasing. The follow-up never happens because nobody has time.",
            },
          ].map((c, i) => (
            <article key={c.title} data-reveal className={`${CARD} p-8`}>
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-indigo-500/70 via-pink-500/70 to-orange-500/70" aria-hidden="true" />
              <p className="font-mono text-sm text-white/40">0{i + 1}</p>
              <h3 className="mt-14 text-3xl font-medium tracking-tight text-white">{c.title}</h3>
              <p className={`mt-3 leading-relaxed ${MUTED}`}>{c.body}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Eyebrow>One Ordinary Day, Before</Eyebrow>
            <p className="mt-6 max-w-md text-3xl font-medium leading-snug tracking-tight text-white" data-reveal>
              None of these customers complained.{" "}
              <span className="text-white/45">They just quietly bought from someone else.</span>
            </p>
          </div>
          <div>
            {dayBefore.map((d) => (
              <div
                key={d.time}
                data-reveal
                className="grid gap-2 border-t border-white/[0.08] py-6 sm:grid-cols-[150px_1fr] sm:gap-8"
              >
                <span className="font-mono text-sm font-medium text-pink-400/90">{d.time}</span>
                <p className="max-w-3xl text-lg leading-relaxed text-white/70">{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Reveal ---------- */}
      <section className="relative overflow-hidden py-20 lg:py-28">

        <div className="relative mx-auto max-w-[1600px] px-6 text-center sm:px-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/55" data-reveal>
            ( Introducing )
          </p>
          <p className="mt-8 text-7xl font-medium tracking-[-0.03em] text-white sm:text-9xl" data-reveal>
            {brand.name}
            <span className="text-sunset">.</span>
          </p>
          <p className="mx-auto mt-8 max-w-2xl text-xl leading-relaxed text-white/60" data-reveal>
            One builder for the systems that run your operations — calls answered, orders taken,
            paperwork processed, follow-ups sent. While you sleep.
          </p>
          <div className="mt-11 flex justify-center" data-reveal>
            <PrimaryCta>{brand.cta.primary}</PrimaryCta>
          </div>
        </div>
      </section>

      {/* ---------- Services ---------- */}
      <section id="services" className="relative mx-auto max-w-[1600px] scroll-mt-28 px-6 py-16 sm:px-12 lg:px-24 lg:py-24">
        <div className="text-center">
          <Eyebrow>What We Build</Eyebrow>
          <h2 className={`${H2} mx-auto mt-6 max-w-3xl`} data-split>
            Six Ways Your Business Runs Itself.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          {services.map((s) => (
            <article key={s.id} data-reveal className={`${CARD} group p-8 sm:p-10`}>
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-indigo-500/60 via-pink-500/60 to-orange-500/60 opacity-60 transition group-hover:opacity-100" aria-hidden="true" />
              <div className="flex items-start justify-between gap-6">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-white/45">
                  {"{ "}
                  {s.title}
                  {" }"}
                </p>
                <span className="font-mono text-sm text-white/35">{s.index} / 06</span>
              </div>
              <h3 className="mt-8 max-w-md text-3xl font-medium leading-[1.1] tracking-tight text-white sm:text-4xl">
                {s.headline}
              </h3>
              <p className={`mt-4 leading-relaxed ${MUTED}`}>{s.body}</p>
              <p className="mt-6 border-l-2 border-pink-500/70 pl-4 text-[15px] leading-relaxed text-white/75">
                {s.whyPays}
              </p>
              <ul className="mt-7 flex flex-wrap gap-2">
                {s.points.map((p) => (
                  <li
                    key={p}
                    className="rounded-md border border-white/10 bg-black/50 px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.13em] text-white/70"
                  >
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Use cases ---------- */}
      <section id="use-cases" className="relative mx-auto max-w-[1600px] scroll-mt-28 px-6 py-16 sm:px-12 lg:px-24 lg:py-24">
        <Eyebrow>Use Cases</Eyebrow>
        <h2 className={`${H2} mt-6 max-w-3xl`} data-split>
          Built For Businesses Like Yours.
        </h2>
        <p className={`mt-6 max-w-2xl text-lg ${MUTED}`} data-reveal>
          Supermarkets in Birmingham, restaurants in London, salons in Toronto, wholesalers in
          Dubai — the leaks are the same everywhere. So is the fix.
        </p>
        <div className="mt-10" data-reveal>
          <UseCases />
        </div>
      </section>

      {/* ---------- Case studies ---------- */}
      <section id="case-studies" className="relative mx-auto max-w-[1600px] scroll-mt-28 px-6 py-16 sm:px-12 lg:px-24 lg:py-24">
        <div className="text-center">
          <Eyebrow>Case Studies</Eyebrow>
          <h2 className={`${H2} mx-auto mt-6 max-w-3xl`} data-split>
            Growth, Plug By Plug.
          </h2>
          <p className={`mx-auto mt-6 max-w-2xl text-lg ${MUTED}`} data-reveal>
            What changes when the gaps close — tap a panel to open it.
          </p>
        </div>
        <div className="mt-16" data-reveal>
          <CaseStudies />
        </div>
      </section>

      {/* ---------- Reviews marquee ---------- */}
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-6 text-center sm:px-12">
          <Eyebrow>What Owners Say</Eyebrow>
          <h2 className={`${H2} mx-auto mt-6 max-w-3xl`} data-split>
            The Sound Of Leaks Closing.
          </h2>
        </div>
        <div
          className="mt-10 space-y-4 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
          data-reveal
        >
          {[
            { row: REVIEWS, cls: "reviews-scroll-left" },
            { row: [...REVIEWS].reverse(), cls: "reviews-scroll-right" },
          ].map(({ row, cls }) => (
            <div key={cls} className="overflow-hidden">
              <div className={`${cls} flex w-max gap-4 pr-4`}>
                {[...row, ...row].map((r, i) => (
                  <figure
                    key={i}
                    className={`spotlight w-[320px] shrink-0 rounded-xl border border-white/10 p-6 transition hover:border-white/25 sm:w-[420px] sm:p-7 ${r.tint}`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-pink-500 to-orange-500 font-mono text-sm font-bold text-white"
                        aria-hidden="true"
                      >
                        {r.role.charAt(0)}
                      </span>
                      <figcaption className="min-w-0">
                        <p className="truncate font-medium text-white">{r.role}</p>
                        <p className="truncate font-mono text-[11px] uppercase tracking-[0.16em] text-white/45">
                          {r.place}
                        </p>
                      </figcaption>
                      <span className="text-sunset ml-auto shrink-0 font-mono text-sm" aria-hidden="true">
                        ★★★★★
                      </span>
                    </div>
                    <blockquote className="mt-5 text-[17px] leading-relaxed text-white/80">
                      “{r.quote}”
                    </blockquote>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-[1600px] px-6 text-center text-sm text-white/40 sm:px-12">
          Example scenarios, shown the way owners describe the change — real client reviews replace
          these as builds go live.
        </p>
      </section>

      {/* ---------- Benchmarks ---------- */}
      <section className="relative mx-auto max-w-[1600px] px-4 py-10 sm:px-8 lg:px-14">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 px-6 py-16 sm:px-12 lg:py-20">
          <div
            className="halftone pointer-events-none absolute inset-0 bg-gradient-to-b from-indigo-600/50 via-pink-600/30 to-orange-500/40"
            style={{ ["--dot" as string]: "rgba(167,139,250,0.5)" }}
            aria-hidden="true"
          />
          <div className="relative">
            <div className="text-center">
              <Eyebrow>Before / After</Eyebrow>
              <h2 className={`${H2} mx-auto mt-6 max-w-3xl`} data-split>
                Same Business. Same Team. No Leaks.
              </h2>
            </div>
            <div className="mt-10 grid gap-4 lg:grid-cols-2">
              {[
                {
                  label: "Calls Answered",
                  big: "~100%",
                  rows: [
                    ["Without an agent", "Missed while busy", "38%"],
                    ["With a voice agent", "Answered 24/7", "100%"],
                  ],
                },
                {
                  label: "Manual Data Entry",
                  big: "~1 Min",
                  rows: [
                    ["Without automation", "2 hours of copy-paste", "100%"],
                    ["With automation", "Syncs itself", "8%"],
                  ],
                },
              ].map((b) => (
                <div
                  key={b.label}
                  data-reveal
                  className="rounded-xl border border-white/15 bg-black/80 p-8 backdrop-blur"
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/50">
                    {b.label}
                  </p>
                  <p className="mt-4 text-6xl font-medium tracking-tight text-white">{b.big}</p>
                  <div className="mt-8 space-y-5 border-t border-dotted border-white/20 pt-7">
                    {b.rows.map(([who, what, w]) => (
                      <div key={who}>
                        <div className="flex items-baseline justify-between gap-4 font-mono text-xs uppercase tracking-[0.14em]">
                          <span className="text-white/55">{who}</span>
                          <span className="text-white/80">{what}</span>
                        </div>
                        <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-white/[0.08]">
                          <div
                            className={`h-full rounded-full ${
                              who.startsWith("With")
                                ? "bg-gradient-to-r from-indigo-500 via-pink-500 to-orange-500"
                                : "bg-white/30"
                            }`}
                            style={{ width: w }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div
              data-reveal
              className="mt-4 overflow-hidden rounded-xl border border-white/15 bg-black/80 backdrop-blur"
            >
              {beforeAfter.map((r) => (
                <div
                  key={r.leak}
                  className="grid gap-2 border-b border-white/[0.08] px-6 py-5 last:border-0 sm:grid-cols-3 sm:gap-6"
                >
                  <p className="font-medium text-white">{r.leak}</p>
                  <p className="text-white/45">{r.before}</p>
                  <p className="text-white/90">{r.after}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-center text-sm text-white/55">
              Illustrative comparison — your demo is measured against your actual numbers.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Real builds ---------- */}
      <section id="builds" className="relative mx-auto max-w-[1600px] scroll-mt-28 px-6 py-16 sm:px-12 lg:px-24 lg:py-24">
        <Eyebrow>Real Builds</Eyebrow>
        <h2 className={`${H2} mt-6 max-w-3xl`} data-split>
          Not Slides. Systems In Daily Use.
        </h2>
        <p className={`mt-6 max-w-2xl text-lg ${MUTED}`} data-reveal>
          Built for a UK supermarket group and used by real teams every day.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {builds.map((b) => (
            <article key={b.title} data-reveal className={`${CARD} p-8 sm:p-10`}>
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-indigo-500/60 via-pink-500/60 to-orange-500/60" aria-hidden="true" />
              <p className="text-sunset text-4xl font-medium tracking-tight">{b.metric}</p>
              <h3 className="mt-4 text-2xl font-medium tracking-tight text-white">{b.title}</h3>
              <p className={`mt-2.5 leading-relaxed ${MUTED}`}>{b.body}</p>
            </article>
          ))}
        </div>

        <div
          data-reveal
          className="relative mt-4 flex flex-col items-start gap-7 overflow-hidden rounded-xl border border-white/10 bg-[#0a0a0d] p-8 sm:p-10 md:flex-row md:items-center"
        >
          <div
            className="halftone pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-gradient-to-l from-violet-600/35 to-transparent"
            style={{ ["--dot" as string]: "rgba(139,92,246,0.45)" }}
            aria-hidden="true"
          />
          <div
            className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 via-pink-500 to-orange-500 text-2xl font-medium text-white"
            aria-hidden="true"
          >
            VS
          </div>
          <div className="relative">
            <h3 className="text-2xl font-medium tracking-tight text-white">
              {brand.founder.name} — {brand.founder.role}
            </h3>
            <p className="mt-2 max-w-2xl leading-relaxed text-white/60">
              Based in {brand.founder.location}, {brand.founder.reach.toLowerCase()}. I build the
              agents, automations and systems myself — you talk to the person who ships your build,
              not a sales team.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <Eyebrow>The Same Day, After</Eyebrow>
            <p className="mt-6 max-w-md text-3xl font-medium leading-snug tracking-tight text-white" data-reveal>
              You focus on growth.{" "}
              <span className="text-white/45">The system handles the rest.</span>
            </p>
          </div>
          <div>
            {dayAfter.map((d) => (
              <div
                key={d.time}
                data-reveal
                className="grid gap-2 border-t border-white/[0.08] py-6 sm:grid-cols-[150px_1fr] sm:gap-8"
              >
                <span className="font-mono text-sm font-medium text-emerald-400">{d.time}</span>
                <p className="max-w-3xl text-lg leading-relaxed text-white/80">{d.text}</p>
              </div>
            ))}
            <p className="mt-6 text-sm text-white/40">
              Illustrative scenario — your demo is built around your actual business.
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section id="process" className="relative mx-auto max-w-[1600px] scroll-mt-28 px-6 py-16 sm:px-12 lg:px-24 lg:py-24">
        <div className="text-center">
          <Eyebrow>How It Works</Eyebrow>
          <h2 className={`${H2} mx-auto mt-6 max-w-3xl`} data-split>
            Set Up In Four Steps.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((p) => (
            <article key={p.step} data-reveal className={`${CARD} p-8`}>
              <p className="font-mono text-sm text-white/40">{p.step}</p>
              <h3 className="mt-16 text-2xl font-medium tracking-tight text-white">{p.title}</h3>
              <p className={`mt-3 leading-relaxed ${MUTED}`}>{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="relative mx-auto max-w-[1600px] scroll-mt-28 px-6 py-16 sm:px-12 lg:px-24 lg:py-24">
        <div className="text-center">
          <Eyebrow>Frequently Asked Questions</Eyebrow>
          <h2 className={`${H2} mx-auto mt-6 max-w-3xl`} data-split>
            Answered Straight.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              open={i === 0}
              data-reveal
              className="group rounded-xl border border-white/10 bg-[#0a0a0d] p-7"
            >
              <summary className="cursor-pointer list-none text-xl font-medium leading-snug tracking-tight text-white [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="mt-6 flex items-center justify-between rounded-lg border border-white/10 bg-black/60 px-4 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
                  <span className="group-open:hidden">Show Answer</span>
                  <span className="hidden group-open:inline">Hide Answer</span>
                  <span className="text-base transition group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </span>
              </summary>
              <p className={`mt-5 leading-relaxed ${MUTED}`}>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ---------- Final CTA + form ---------- */}
      <section id="demo" className="relative scroll-mt-28 px-4 pb-16 pt-6 sm:px-8 lg:px-14">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 px-6 py-14 sm:px-12 lg:py-20">
          <div className="absolute inset-0 bg-black/35 backdrop-blur-[2px]" aria-hidden="true" />
          <div className="relative mx-auto max-w-3xl">
            <div className="text-center">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/60" data-reveal>
                ( Let&apos;s Talk )
              </p>
              <h2 className={`${H2} mt-7`} data-split>
                Put One Problem
                <br />
                On <span className="text-sunset">Autopilot.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg text-white/60" data-reveal>
                Tell us what&apos;s eating your team&apos;s time. We&apos;ll build a working demo
                for your business — free, before you commit to anything.
              </p>
            </div>
            <div
              data-reveal
              className="mt-10 rounded-xl border border-white/12 bg-black/70 p-7 backdrop-blur-xl sm:p-10"
            >
              <DemoForm />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="relative overflow-hidden border-t border-white/[0.08]">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-6 py-14 sm:px-12 lg:grid-cols-2 lg:px-24">
          <div>
            <div className="flex items-center gap-4">
              <LogoMark />
              <p className="font-serif text-4xl italic text-white">
              {brand.name.toLowerCase()}
              <span className="ml-3 align-middle font-mono text-xs not-italic uppercase tracking-[0.2em] text-white/45">
                /ˈjʌn.trə/ · noun
              </span>
              </p>
            </div>
            <ol className="mt-6 max-w-md list-decimal space-y-2 pl-5 leading-relaxed text-white/55">
              <li>A machine, an instrument, a device that does the work.</li>
              <li>
                {brand.tagline} Built by {brand.founder.name}, {brand.founder.location} —
                worldwide.
              </li>
            </ol>
            <a
              href="#demo"
              className="mt-8 inline-flex items-center gap-3 rounded-lg border border-white/12 bg-white/[0.04] px-5 py-3 font-mono text-[13px] uppercase tracking-[0.14em] text-white transition hover:bg-white/[0.08]"
            >
              Book A Free Demo <span aria-hidden="true">&gt;</span>
            </a>
          </div>
          <nav className="grid grid-cols-2 gap-10 sm:grid-cols-3" aria-label="Footer">
            {[
              [
                "Services",
                [
                  ["Voice Agents", "#services"],
                  ["WhatsApp Agents", "#services"],
                  ["Automations", "#services"],
                  ["Websites", "#services"],
                ],
              ],
              [
                "Company",
                [
                  ["Use Cases", "#use-cases"],
                  ["Case Studies", "#case-studies"],
                  ["Real Builds", "#builds"],
                  ["Process", "#process"],
                ],
              ],
              [
                "Start",
                [
                  ["Free Demo", "#demo"],
                  ["FAQ", "#faq"],
                  ["Back To Top", "#top"],
                ],
              ],
            ].map(([heading, links]) => (
              <div key={heading as string}>
                <p className="font-medium text-white">{heading as string}</p>
                <ul className="mt-5 space-y-3.5">
                  {(links as Array<[string, string]>).map(([label, href]) => (
                    <li key={label}>
                      <a href={href} className="text-white/55 transition hover:text-white">
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="relative">

          <p
            className="relative select-none text-center font-serif text-[21vw] leading-[0.82] tracking-tight text-white"
            aria-hidden="true"
          >
            {brand.name}
          </p>
        </div>
        <div className="relative flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] px-6 py-6 text-sm text-white/40 sm:px-12 lg:px-24">
          <p>
            © {new Date().getFullYear()} {brand.name}. Built by {brand.founder.name}.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em]">
            Birmingham, UK · Worldwide
          </p>
        </div>
      </footer>
    </main>
  );
}
