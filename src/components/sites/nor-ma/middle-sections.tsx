"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { cn } from "@/lib/utils";
import { features, compareRows, appleIcon, focusIcon, type CompareCell } from "./data";
import { ArrowRight, ChevronDown, Container, LazyVideo, OrderLink, Reveal, SHOP_HREF, SITE, media } from "./primitives";

/* --------------------------------------------------------------- Features */

const fi = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const FEATURE_ICONS: Record<string, React.ReactNode> = {
  blocking: (
    <svg viewBox="0 0 16 16" width="17" height="17" {...fi}>
      <circle cx="8" cy="8" r="5.5" />
      <path d="M4.1 4.1l7.8 7.8" />
    </svg>
  ),
  presets: (
    <svg viewBox="0 0 16 16" width="17" height="17" {...fi}>
      <rect x="2" y="4.6" width="8.4" height="8.4" rx="2" />
      <path d="M5.4 2.6h6.2A2 2 0 0 1 13.6 4.6v6.2" />
    </svg>
  ),
  holdtoblock: (
    <svg viewBox="0 0 16 16" width="17" height="17" {...fi}>
      <path d="M6.6 8.2V3.8a1.3 1.3 0 0 1 2.6 0v4.6" />
      <path d="M9.2 7.6a1.2 1.2 0 0 1 2.4 0v2.9a3.4 3.4 0 0 1-3.4 3.4H7.6a3 3 0 0 1-2.3-1.1L3.6 10.9a1.15 1.15 0 0 1 1.7-1.5l1.3 1.2" />
    </svg>
  ),
  timer: (
    <svg viewBox="0 0 16 16" width="17" height="17" {...fi}>
      <circle cx="8" cy="9" r="5.5" />
      <path d="M8 6v3l2 1.3M6.2 1.6h3.6" />
    </svg>
  ),
  hardlock: (
    <svg viewBox="0 0 16 16" width="17" height="17" {...fi}>
      <rect x="3" y="7" width="10" height="7" rx="1.6" />
      <path d="M5.4 7V5.2a2.6 2.6 0 0 1 5.2 0V7" />
    </svg>
  ),
  winddown: (
    <svg viewBox="0 0 16 16" width="17" height="17" {...fi}>
      <path d="M13 9.3A5.5 5.5 0 0 1 6.7 3 5.5 5.5 0 1 0 13 9.3Z" />
    </svg>
  ),
  mac: (
    <svg viewBox="0 0 16 16" width="17" height="17" {...fi}>
      <rect x="2" y="3" width="12" height="8" rx="1.3" />
      <path d="M1 13.4h14" />
    </svg>
  ),
  insights: (
    <svg viewBox="0 0 16 16" width="17" height="17" {...fi}>
      <path d="M3 3v9.2a.8.8 0 0 0 .8.8H13" />
      <path d="M5.5 10.5 8 7.5l2 1.8 2.8-4" />
    </svg>
  ),
  leaderboard: (
    <svg viewBox="0 0 16 16" width="17" height="17" {...fi}>
      <path d="M2.4 13.4h11.2" />
      <path d="M6.2 13.4V6.4h3.6v7" />
      <path d="M2.6 13.4V9.2h3.6M9.8 13.4V10.4h3.6v3" />
    </svg>
  ),
  achievements: (
    <svg viewBox="0 0 16 16" width="17" height="17" {...fi}>
      <path d="M5 3h6v3a3 3 0 0 1-6 0V3Z" />
      <path d="M11 3.8h1.5a1.3 1.3 0 0 1 0 2.6h-.5M5 3.8H3.5a1.3 1.3 0 0 0 0 2.6H4" />
      <path d="M8 9v2.4M6 13.2h4M6.7 11.4h2.6" />
    </svg>
  ),
  soon: (
    <svg viewBox="0 0 16 16" width="17" height="17" {...fi}>
      <path d="M6.4 2.6 7.5 5.7 10.6 6.8 7.5 7.9 6.4 11 5.3 7.9 2.2 6.8 5.3 5.7 6.4 2.6Z" />
      <path d="M11.6 9 12.2 10.7 13.9 11.3 12.2 11.9 11.6 13.6 11 11.9 9.3 11.3 11 10.7 11.6 9Z" />
    </svg>
  ),
};

export function Features() {
  const [active, setActive] = useState(0);
  const f = features[active];

  return (
    <section id="features" className="scroll-mt-24 px-4">
      <div className="mx-auto max-w-[1920px] rounded-t-[28px] bg-paper-2 pb-28 pt-20">
        <Container>
          <div className="grid grid-cols-[1fr_280px] items-stretch gap-16">
            <div className="flex flex-col">
              <div>
                <Reveal>
                  <h2 className="max-w-[20ch] text-[length:var(--text-h2)] font-semibold leading-[1.1] tracking-[-0.015em] text-ink text-balance">
                    What the app does.
                  </h2>
                </Reveal>
                <div className="mt-8 flex flex-wrap gap-2">
                  {features.map((item, i) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setActive(i)}
                      aria-pressed={i === active}
                      className={cn(
                        "relative inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[0.875rem] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ink/30",
                        i === active
                          ? "border-ink bg-ink text-paper"
                          : item.key === "soon"
                            ? "border-dashed border-ink/20 bg-transparent text-ink-3 hover:border-ink/40 hover:text-ink-2"
                            : "border-line bg-paper text-ink-2 hover:border-ink/30 hover:text-ink",
                      )}
                    >
                      {FEATURE_ICONS[item.key]}
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
              <div key={f.key} className="fade-soft mt-auto pt-12">
                <h3 className="text-[length:var(--text-h3)] font-semibold leading-snug text-ink">{f.title}</h3>
                <p className="mt-4 max-w-[44ch] text-[length:var(--text-body-lg)] leading-[1.5] text-ink-2">{f.desc}</p>
                {f.key === "mac" && (
                  <a
                    href={`${SITE}/mac`}
                    className="group mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-ink underline-offset-4 hover:underline"
                  >
                    Norma for Mac
                    <ArrowRight size={15} />
                  </a>
                )}
              </div>
            </div>
            <div className="flex justify-end">
              <div className="aspect-[1180/2556] w-full max-w-[280px] overflow-hidden rounded-[44px] border border-ink/10 bg-ink/10 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.25)]">
                <LazyVideo key={f.key} base={f.video} poster={f.poster} className="h-full w-full object-cover" />
              </div>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- The data */

const STATS = [
  { target: 220, display: "220", suffix: "", u: "phone checks", s: "every day" },
  { target: 150, display: "150", suffix: "", u: "unlocks", s: "every day" },
  { target: 23, display: "23", suffix: "", u: "minutes", s: "to refocus after each one" },
  { target: 4, display: "4 h", suffix: " h", u: "of screen time", s: "on average, daily" },
];

function CountUp({ target, display, suffix, delay, started }: { target: number; display: string; suffix: string; delay: number; started: boolean }) {
  const [value, setValue] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!started) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const raf = requestAnimationFrame(() => setDone(true));
      return () => cancelAnimationFrame(raf);
    }
    let raf = 0;
    let start: number | null = null;
    const step = (now: number) => {
      if (start === null) start = now;
      const t = now - start - delay;
      if (t < 0) {
        raf = requestAnimationFrame(step);
        return;
      }
      const p = Math.min(1, t / 1100);
      setValue(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) raf = requestAnimationFrame(step);
      else setDone(true);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [started, target, delay]);

  return (
    <span className="nums block whitespace-nowrap text-[clamp(1.875rem,1.1rem+2.1vw,2.75rem)] font-semibold leading-none tracking-[-0.04em] text-paper">
      {done ? display : `${value}${suffix}`}
    </span>
  );
}

/** Number field that also changes value by dragging vertically (source: ns-resize scrubber). */
function ScrubField({
  label,
  value,
  onChange,
  suffix,
  min,
  max,
  sensitivity,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  suffix?: string;
  min: number;
  max: number;
  sensitivity: number;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const onMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    const startY = e.clientY;
    const startValue = Number(value) || 0;
    let moved = false;
    document.body.style.cursor = "ns-resize";
    document.body.style.userSelect = "none";
    const onMove = (ev: globalThis.MouseEvent) => {
      const dy = startY - ev.clientY;
      if (Math.abs(dy) > 2) moved = true;
      onChange(String(Math.min(max, Math.max(min, startValue + Math.round(dy / sensitivity)))));
    };
    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      if (!moved) inputRef.current?.select();
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  };

  return (
    <div>
      <label className="block text-[0.8125rem] font-medium text-paper">{label}</label>
      <div
        onMouseDown={onMouseDown}
        className="mt-1.5 flex cursor-ns-resize select-none items-center gap-1 rounded-full border border-white/25 bg-white/5 px-5 transition-colors focus-within:border-white/70"
      >
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          aria-label={label}
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9]/g, "").slice(0, 3))}
          className="nums w-full min-w-0 cursor-ns-resize bg-transparent py-2.5 text-[1.0625rem] font-semibold text-paper outline-none"
        />
        {suffix && <span className="text-[0.875rem] font-medium text-white/50">{suffix}</span>}
      </div>
    </div>
  );
}

function ScreenTimeCalculator() {
  const [age, setAge] = useState("24");
  const [hours, setHours] = useState("6");
  const a = Math.min(100, Math.max(1, Number(age) || 0));
  const h = Math.min(24, Math.max(0, Number(hours) || 0));
  const yearsLeft = Math.max(0, 80 - a);
  const share = (h / 24) * 100;

  return (
    <div className="overflow-hidden rounded-2xl border border-white/15 bg-white/10 backdrop-blur-md">
      <div className="grid grid-cols-2">
        <div className="border-r border-white/15 p-7">
          <h3 className="max-w-[22ch] text-[length:var(--text-h3)] font-semibold leading-snug text-paper">See your screen time in years.</h3>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <ScrubField label="Your age" value={age} onChange={setAge} min={1} max={100} sensitivity={5} />
            <ScrubField label="Daily screen time" value={hours} onChange={setHours} suffix="h" min={0} max={24} sensitivity={8} />
          </div>
        </div>
        <div className="grid grid-cols-2 items-start gap-5 p-7">
          <div>
            <p className="nums text-[clamp(1.625rem,1.1rem+1.4vw,2.125rem)] font-semibold leading-none tracking-[-0.03em] text-paper">
              {((h * yearsLeft) / 24).toFixed(1)}
              <span className="text-white/50"> years</span>
            </p>
            <p className="mt-1.5 text-[0.8125rem] leading-snug text-white/65">still ahead of you, on your phone</p>
          </div>
          <div>
            <p className="nums text-[clamp(1.625rem,1.1rem+1.4vw,2.125rem)] font-semibold leading-none tracking-[-0.03em] text-paper">
              {Math.round(share)}%
            </p>
            <p className="mt-1.5 text-[0.8125rem] leading-snug text-white/65">of your entire life</p>
            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/20">
              <div className="h-full rounded-full bg-paper transition-[width] duration-300 ease-[var(--ease-norma)]" style={{ width: `${Math.min(100, share)}%` }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function TheData() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = gridRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="relative z-10 -mt-8 px-4 pb-16 pt-0">
      <Reveal>
        <div className="relative mx-auto flex min-h-[84vh] max-w-[1920px] flex-col justify-between overflow-hidden rounded-[28px] bg-coal">
          <img loading="lazy" src={media("/shop/data-bg-2.jpg")} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover object-[50%_50%]" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-black/15" />
          <Container className="relative z-10 flex w-full flex-row items-start justify-between gap-16 pt-14">
            <h2 className="max-w-[18ch] text-[length:var(--text-h2)] font-semibold leading-[1.1] tracking-[-0.015em] text-paper text-balance">
              A day on a phone, in numbers.
            </h2>
            <div ref={gridRef} className="grid w-full max-w-[480px] shrink-0 grid-cols-2 gap-3">
              {STATS.map((s, i) => (
                <div key={s.display} className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-md">
                  <CountUp target={s.target} display={s.display} suffix={s.suffix} delay={130 * i} started={started} />
                  <span className="mt-4 block text-[0.9375rem] font-medium leading-snug text-paper">{s.u}</span>
                  <span className="block text-[0.8125rem] leading-snug text-white/60">{s.s}</span>
                </div>
              ))}
            </div>
          </Container>
          <Container className="relative z-10 w-full pb-10 pt-10">
            <div className="flex flex-row items-center gap-3">
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-paper px-6 text-[1rem] font-semibold text-ink transition-[background-color,transform] duration-200 ease-[var(--ease-norma)] hover:bg-paper/90 active:scale-[0.99]"
              >
                See your screen time
                <ChevronDown size={15} strokeWidth={1.7} className={cn("transition-transform duration-300 ease-[var(--ease-norma)]", open && "rotate-180")} />
              </button>
              <a
                href={SHOP_HREF}
                className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-6 text-[1rem] font-semibold text-paper backdrop-blur-md transition-colors hover:bg-white/20"
              >
                Order
                <ArrowRight />
              </a>
            </div>
            {open && (
              <div className="tier-reveal mt-6">
                <ScreenTimeCalculator />
              </div>
            )}
          </Container>
        </div>
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------- Comparison */

function Cell({ value, dark }: { value: CompareCell; dark: boolean }) {
  if (value === true)
    return (
      <svg viewBox="0 0 16 16" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={cn("mx-auto", dark ? "text-paper" : "text-ink")} aria-label="Yes">
        <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
      </svg>
    );
  if (value === false)
    return (
      <svg viewBox="0 0 16 16" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" className="mx-auto text-ink/25" aria-label="No">
        <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
      </svg>
    );
  if (value === "~")
    return (
      <svg viewBox="0 0 14 10" width="22" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="mx-auto text-ink-3" aria-label="Varies">
        <path d="M1.5 6q2.5-4 5 0t5 0" />
      </svg>
    );
  if (value === "-")
    return (
      <span className="text-[1.15rem] text-ink/25" aria-label="Not applicable">
        –
      </span>
    );
  return <span className={cn("whitespace-nowrap text-[0.875rem] font-medium", dark ? "text-paper" : "text-ink")}>{value}</span>;
}

function Tip({ text }: { text: string }) {
  return (
    <span className="group/tip relative inline-flex shrink-0 align-middle">
      <button
        type="button"
        aria-label={text}
        className="inline-flex size-[1.125rem] items-center justify-center rounded-full border border-line text-[0.625rem] font-semibold text-ink-3 outline-none transition-colors hover:border-ink/50 hover:text-ink focus-visible:ring-2 focus-visible:ring-ink/40"
      >
        ?
      </button>
      <span
        role="tooltip"
        className="pointer-events-none absolute left-0 top-full z-30 mt-2 w-max max-w-[15rem] rounded-lg bg-ink px-2.5 py-1.5 text-left text-[0.75rem] font-normal leading-snug text-paper opacity-0 shadow-lg transition-opacity duration-150 group-focus-within/tip:opacity-100 group-hover/tip:opacity-100"
      >
        {text}
      </span>
    </span>
  );
}

export function Comparison() {
  const head = "flex flex-col items-center gap-2.5";
  return (
    <section className="bg-paper py-16">
      <Container>
        <Reveal>
          <h2 className="max-w-[20ch] text-[length:var(--text-h2)] font-semibold leading-[1.1] tracking-[-0.015em] text-balance">How Norma compares.</h2>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-12 overflow-hidden rounded-2xl border border-line bg-paper">
            <table className="w-full border-separate border-spacing-0 text-left">
              <thead>
                <tr>
                  <th className="w-[30%] bg-paper-2 px-5 py-6 align-middle" />
                  <th className="bg-coal px-4 py-6 text-center align-middle">
                    <span className={head}>
                      <span className="flex h-12 items-center justify-center">
                        <img loading="lazy" src={media("/disc.png")} alt="" aria-hidden className="size-12 object-contain" />
                      </span>
                      <span className="text-[0.9375rem] font-semibold leading-tight text-paper">Norma</span>
                    </span>
                  </th>
                  <th className="bg-paper-2 px-4 py-6 text-center align-middle">
                    <span className={head}>
                      <span className="flex h-12 items-center justify-center">
                        <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" className="text-ink-2" aria-hidden>
                          <path d={appleIcon} />
                        </svg>
                      </span>
                      <span className="text-[0.9375rem] font-semibold leading-tight text-ink">Screen Time</span>
                    </span>
                  </th>
                  <th className="bg-paper-2 px-4 py-6 text-center align-middle">
                    <span className={head}>
                      <span className="flex h-12 items-center justify-center">
                        <svg width="26" height="26" fill="currentColor" viewBox="0 0 256 256" className="text-ink-2" aria-hidden>
                          {focusIcon.map((d) => (
                            <path key={d} d={d} />
                          ))}
                        </svg>
                      </span>
                      <span className="text-[0.9375rem] font-semibold leading-tight text-ink">Focus apps</span>
                    </span>
                  </th>
                  <th className="bg-paper-2 px-4 py-6 text-center align-middle">
                    <span className={head}>
                      <span className="flex h-12 items-center justify-center">
                        <span className="flex items-center gap-1.5">
                          <img loading="lazy" src={media("/compare/brick.webp")} alt="" aria-hidden className="size-7 object-contain" />
                          <img loading="lazy" src={media("/compare/tapout.webp")} alt="" aria-hidden className="size-7 object-contain" />
                        </span>
                      </span>
                      <span className="text-[0.9375rem] font-semibold leading-tight text-ink">The alternatives</span>
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {compareRows.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" className="border-t border-line px-5 py-4 text-left align-middle text-[0.9375rem] font-medium text-ink">
                      <span className="inline-flex items-center gap-1.5">
                        {row.label}
                        {row.tip && <Tip text={row.tip} />}
                      </span>
                    </th>
                    {row.cells.map((cell, i) => (
                      <td
                        key={i}
                        className={cn("px-4 py-4 text-center align-middle", i === 0 ? "border-t border-line-inverse bg-coal" : "border-t border-line")}
                      >
                        <Cell value={cell} dark={i === 0} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
        <Reveal delay={140}>
          <div className="mt-10 flex justify-center">
            <OrderLink />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
