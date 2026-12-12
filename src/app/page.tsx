import AuroraBackground from "@/components/AuroraBackground";
import SalesGraph from "@/components/SalesGraph";
import Tools from "@/components/Tools";
import HowItWorks from "@/components/HowItWorks";
import DemoForm from "@/components/DemoForm";
import ScrollFx from "@/components/ScrollFx";
import { brand } from "@/config/brand";
import { faqs, processSteps, services } from "@/lib/content";

const MUTED = "text-white/55";
const CARD =
  "spotlight relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl transition duration-500 hover:border-white/30";
const H2 = "text-[2rem] font-medium sm:text-5xl lg:text-6xl leading-[1.04] tracking-[-0.02em] text-white";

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
        <div className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between rounded-[10px] border border-white/15 bg-white/[0.05] px-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl sm:px-7">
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
              ["Tools", "#tools"],
              ["How It Works", "#how"],
              ["Services", "#services"],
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
              href="#how"
              className="hidden h-11 items-center rounded-lg border border-white/12 bg-white/[0.04] px-5 font-mono text-[13px] font-medium uppercase tracking-[0.14em] text-white transition hover:bg-white/[0.08] sm:inline-flex"
            >
              How It Works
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
        <div className="relative mx-auto grid w-full min-w-0 max-w-[1600px] items-center gap-10 px-5 pb-16 pt-28 sm:px-12 sm:pb-24 sm:pt-32 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-24 lg:pb-20 lg:pt-36">
          <div className="min-w-0">
          <p
            className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-white/55"
            data-reveal
          >
            <span className="inline-block h-3 w-3 rounded-[2px] bg-gradient-to-br from-indigo-500 via-pink-500 to-orange-500" aria-hidden="true" />
            AI Agents For Businesses, Worldwide
          </p>
          <h1
            className="mt-8 max-w-5xl text-[2.65rem] font-medium leading-[1.02] tracking-[-0.025em] text-white sm:text-7xl lg:text-[4.9rem] xl:text-[5.9rem]"
            data-split
            data-letters
          >
            Your Business,
            <br />
            Running <span className="text-sunset">Itself.</span>
          </h1>
          <p className={`mt-6 max-w-2xl text-lg leading-relaxed sm:mt-8 sm:text-xl ${MUTED}`} data-reveal>
            {brand.name} builds {brand.tagline} Voice agents that answer every call, WhatsApp
            agents that take orders, and automations that delete the manual work.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-11 sm:gap-4" data-reveal>
            <PrimaryCta>{brand.cta.primary}</PrimaryCta>
            <a
              href="#tools"
              className="inline-flex h-14 items-center gap-3 rounded-lg border border-white/12 bg-black/50 px-6 font-mono text-sm font-medium uppercase tracking-[0.14em] text-white backdrop-blur transition hover:bg-white/[0.06]"
            >
              <span className="text-white/40">$</span> try-the-tools
            </a>
          </div>
          <p className="mt-8 font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-white/40 sm:mt-12 sm:text-xs sm:tracking-[0.22em]" data-reveal>
            Any Language — Auto-Detected &nbsp;&nbsp;|&nbsp;&nbsp; 24/7, Even At 2am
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


      {/* ---------- Interactive tools ---------- */}
      <section id="tools" className="relative mx-auto max-w-[1600px] scroll-mt-28 px-5 py-12 sm:px-12 sm:py-16 lg:px-24 lg:py-24">
        <Eyebrow>Try It Yourself</Eyebrow>
        <h2 className={`${H2} mt-6 max-w-3xl`} data-split>
          Don&apos;t Read About It. Play With It.
        </h2>
        <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${MUTED}`} data-reveal>
          Four small tools, right here. See what missed calls cost you, hear an agent answer
          in your shop&apos;s name, and watch a WhatsApp order get handled in seconds.
        </p>
        <div className="mt-10" data-reveal>
          <Tools />
        </div>
      </section>

      <HowItWorks />

      {/* ---------- Services ---------- */}
      <section id="services" className="relative mx-auto max-w-[1600px] scroll-mt-28 px-5 py-12 sm:px-12 sm:py-16 lg:px-24 lg:py-24">
        <div className="text-center">
          <Eyebrow>What We Build</Eyebrow>
          <h2 className={`${H2} mx-auto mt-6 max-w-3xl`} data-split>
            Six Ways Your Business Runs Itself.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article key={s.id} data-reveal className="group relative overflow-hidden rounded-2xl border border-white/15 bg-white/[0.05] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.08]">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-indigo-500/60 via-pink-500/60 to-orange-500/60 opacity-60 transition group-hover:opacity-100" aria-hidden="true" />
              <div className="flex items-start justify-between gap-6">
                <p className="font-mono text-[10px] font-medium uppercase leading-relaxed tracking-[0.16em] text-white/45 sm:text-[11px] sm:tracking-[0.24em]">
                  {"{ "}
                  {s.title}
                  {" }"}
                </p>
                <span className="shrink-0 whitespace-nowrap font-mono text-sm text-white/35">{s.index} / 06</span>
              </div>
              <h3 className="mt-5 text-[1.35rem] font-medium leading-[1.15] tracking-tight text-white">
                {s.headline}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">
                {s.whyPays}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- Process ---------- */}
      <section id="process" className="relative mx-auto max-w-[1600px] scroll-mt-28 px-5 py-12 sm:px-12 sm:py-16 lg:px-24 lg:py-24">
        <div className="text-center">
          <Eyebrow>Getting Started</Eyebrow>
          <h2 className={`${H2} mx-auto mt-6 max-w-3xl`} data-split>
            Set Up In Four Steps.
          </h2>
        </div>
        <div className="mx-auto mt-12 max-w-3xl">
          {processSteps.map((p, i) => (
            <article
              key={p.step}
              data-stack-card
              className="sticky mb-6 overflow-hidden rounded-3xl border border-white/15 bg-[#0b0b12]/90 p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_-12px_50px_rgba(0,0,0,0.55)] backdrop-blur-2xl sm:p-10"
              style={{ top: `calc(104px + ${i * 14}px)` }}
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-indigo-500/70 via-pink-500/70 to-orange-500/70" aria-hidden="true" />
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h3 className="text-2xl font-medium tracking-tight text-white sm:text-3xl">{p.title}</h3>
                  <p className={`mt-3 max-w-xl leading-relaxed ${MUTED}`}>{p.body}</p>
                </div>
                <p className="text-sunset shrink-0 font-mono text-5xl font-bold leading-none sm:text-6xl">{p.step}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="relative mx-auto max-w-[1600px] scroll-mt-28 px-5 py-12 sm:px-12 sm:py-16 lg:px-24 lg:py-24">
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
              className="group rounded-2xl border border-white/15 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl p-6 transition duration-500 hover:border-white/30"
            >
              <summary className="cursor-pointer list-none text-xl font-medium leading-snug tracking-tight text-white [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="mt-6 flex items-center justify-between rounded-lg border border-white/15 bg-white/[0.05] px-4 py-3 backdrop-blur font-mono text-[11px] uppercase tracking-[0.2em] text-white/55">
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
              className="mt-10 rounded-2xl border border-white/15 bg-white/[0.05] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_18px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl p-6 sm:p-10"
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
                {brand.tagline} Based in {brand.founder.location} —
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
            className="relative select-none text-center font-serif text-[19vw] leading-[0.82] tracking-tight text-white"
            aria-hidden="true"
          >
            {brand.name}
          </p>
        </div>
        <div className="relative flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] px-6 py-6 text-sm text-white/40 sm:px-12 lg:px-24">
          <p>
            © {new Date().getFullYear()} {brand.name}.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em]">
            Birmingham, UK · Worldwide
          </p>
        </div>
      </footer>
    </main>
  );
}
