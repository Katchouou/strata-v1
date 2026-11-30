"use client";

/*
 * Homepage, part 1. Each section reuses a nor.ma layout with component-library content:
 * hero → dark inset hero; stack band → "Used by people at these companies"; quick start →
 * the two-column "Blocking that lives outside your phone" block with its auto gallery;
 * live preview → "What the app does" tab band; numbers → the dark "A day on a phone" card.
 */

import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent, type ReactNode } from "react";
import { Button as MolarButton } from "@molar/design-system";
import { cn } from "@/lib/utils";
import { installCommand, site } from "../config";
import { componentBySlug, components, localizeComponent } from "../content/components";
import { type Tx } from "../i18n";
import { useLang, useT } from "../i18n/context";
import { Link } from "../i18n/link";
import { StageCanvas, STAGES, statesFor } from "../molar/stages";
import { Icon, type IconName } from "../ui/icons";
import { CommandLine } from "./code-block";
import { Container } from "./parts";
import { HeroBackdrop } from "./hero-backdrop";
import { HeroDemo } from "./hero-demo";
import { Reveal } from "./reveal";

/* ------------------------------------------------------------------ Hero */

export function HomeHero() {
  const t = useT();
  return (
    <section className="relative z-10 px-3 pt-3 sm:px-4 sm:pt-4">
      <div data-theme="light" className="relative mx-auto flex min-h-[84vh] max-w-[1920px] flex-col overflow-hidden rounded-[28px] bg-[#d7d7d7] text-fg">
        <HeroBackdrop />
        <Container wide className="relative z-10 pt-32 sm:pt-40">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-center lg:gap-[72px]">
            <Reveal delay={80} className="lg:shrink-0">
              <h1 className="font-normal text-[#0a0a0a]">
                <span className="block whitespace-nowrap text-[clamp(3.5rem,1.6rem+4.6vw,5.5rem)] leading-[1] tracking-[0.01em]">STRATA UI</span>
                <span className="mt-4 block text-[clamp(1.75rem,1.1rem+1.6vw,2.75rem)] leading-[1.15] tracking-[-0.01em]">{t("From the Molar library.", "来自 Molar 组件库。")}</span>
              </h1>
            </Reveal>
            <Reveal delay={160} className="min-w-0 lg:max-w-[30rem]">
              <p className="max-w-[30ch] text-balance text-[length:var(--text-body-lg)] font-medium leading-[1.5] text-[#0a0a0a]">
                {t("One Skill that gets you a page built from the real components.", "一个 Skill，直接给你用真实组件搭出来的页面。")}
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <CommandLine command={installCommand} className="max-w-[30rem] border-black/10 bg-white/70" />
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-[0.8125rem] font-medium text-[#3a3a3a]">
                  <a href={site.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#0a0a0a]">
                    <Icon name="github" size={14} /> strata-ui-skill
                  </a>
                  <a href={site.libraryRepo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#0a0a0a]">
                    <Icon name="code" size={14} /> {t("Molar library", "Molar 组件库")}
                  </a>
                  <a href={site.zip} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-[#0a0a0a]">
                    <Icon name="package" size={14} /> ZIP
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
        <div className="relative z-0 mx-auto mt-14 h-[19rem] w-full max-w-[65rem] px-6 pt-4 [clip-path:inset(-120px_-120px_0_-120px)] sm:h-[24rem] sm:px-16">
          <HeroDemo />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Stack band */

/** Everything named in the kit: where the Skill runs (Codex, Claude Code), what the generated app
 * is built with (React 18+, TypeScript, Vite), what the installer needs (Node.js 18+, Git),
 * the optional Figma delivery, and the fallback icon set (Heroicons). */
const STACK = ["Codex", "Claude Code", "React 18+", "TypeScript", "Vite", "Node.js 18+", "Figma", "Heroicons", "Git"];
const SLOTS = 7;
/** Slots beyond the first few hide on narrow screens, like the reference's 3/4/5/7 logo counts. */
const slotVisibility = (i: number) => (i >= 5 ? "hidden min-[900px]:flex" : i >= 4 ? "hidden min-[700px]:flex" : i >= 3 ? "hidden min-[480px]:flex" : "flex");

export function StackBand() {
  const t = useT();
  const [slots, setSlots] = useState(() => STACK.slice(0, SLOTS).map((_, i) => i));
  const [opacity, setOpacity] = useState(() => Array.from({ length: SLOTS }, () => 1));
  const slotsRef = useRef(slots);
  useEffect(() => {
    slotsRef.current = slots;
  }, [slots]);

  // Every 2s one random slot fades out (420ms) and comes back as a name that isn't shown.
  useEffect(() => {
    let swap = 0;
    const id = window.setInterval(() => {
      const current = slotsRef.current;
      const free = STACK.map((_, i) => i).filter((i) => !current.includes(i));
      const slot = Math.floor(Math.random() * current.length);
      const next = free[Math.floor(Math.random() * free.length)];
      setOpacity((o) => o.map((v, i) => (i === slot ? 0 : v)));
      swap = window.setTimeout(() => {
        setSlots((s) => s.map((v, i) => (i === slot ? next : v)));
        setOpacity((o) => o.map((v, i) => (i === slot ? 1 : v)));
      }, 420);
    }, 2000);
    return () => {
      window.clearInterval(id);
      window.clearTimeout(swap);
    };
  }, []);

  // Cursor-following note on "Figma", eased toward the pointer (the reference's Meta easter egg).
  const [hover, setHover] = useState(false);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const tipRef = useRef<HTMLDivElement>(null);
  // The easing loop only runs while the note is visible.
  useEffect(() => {
    if (!hover) return;
    let raf = 0;
    const loop = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.2;
      pos.current.y += (target.current.y - pos.current.y) * 0.2;
      if (tipRef.current) tipRef.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [hover]);

  return (
    <section className="relative z-0 -mt-8 px-3 sm:px-4">
      <div className="mx-auto max-w-[1920px] overflow-hidden rounded-b-[28px] bg-subtle px-6 pb-12 pt-[4.75rem] text-center sm:pb-16 sm:pt-24">
        <p className="mx-auto max-w-[34ch] text-[1.375rem] font-semibold leading-[1.2] tracking-[-0.01em] text-balance sm:text-[1.75rem]">{t("Runs in your agent. Ships React, TypeScript and Vite.", "在你的 AI 工具里运行，交付 React + TypeScript + Vite 应用。")}</p>
        <div className="mx-auto mt-12 flex w-full max-w-[976px] flex-nowrap items-center justify-center gap-x-6 sm:mt-14">
          {slots.map((nameIndex, i) => {
            const name = STACK[nameIndex];
            return (
              <div
                key={i}
                className={cn("relative min-w-0 flex-1 basis-0 items-center justify-center transition-opacity duration-500 ease-[var(--ease-strata)]", slotVisibility(i))}
                style={{ opacity: opacity[i] ?? 1 }}
              >
                <span className="whitespace-nowrap text-[1.125rem] font-semibold tracking-[-0.02em] text-fg/55">{name}</span>
                {name === "Figma" && (
                  <span
                    className="absolute -inset-x-6 -inset-y-6 hidden cursor-default lg:block"
                    onMouseEnter={(e: ReactMouseEvent) => {
                      target.current = { x: e.clientX, y: e.clientY };
                      pos.current = { x: e.clientX, y: e.clientY };
                      setHover(true);
                    }}
                    onMouseMove={(e: ReactMouseEvent) => {
                      target.current = { x: e.clientX, y: e.clientY };
                    }}
                    onMouseLeave={() => setHover(false)}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div ref={tipRef} aria-hidden className={cn("pointer-events-none fixed left-0 top-0 z-[60] hidden transition-opacity duration-200 lg:block", hover ? "opacity-100" : "opacity-0")}>
        <span className="-ml-3 -mt-2 inline-block -translate-x-full -translate-y-full whitespace-nowrap rounded-full bg-inverse px-3 py-1.5 text-[0.75rem] font-medium italic text-on-inverse shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]">
          {t("Replicated 1:1 from the Molar Figma library.", "按 Molar Figma 组件库 1:1 复刻。")}
        </span>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ Quick start */

type Slide = { key: string; label: string; dark: boolean; content: ReactNode };

const slidesFor = (t: Tx): Slide[] => [
  {
    key: "install",
    label: t("01 · Install", "01 · 安装"),
    dark: true,
    content: (
      <div className="w-full max-w-[26rem] font-mono text-[0.8125rem] leading-[1.9] text-white/85">
        <p className="break-all">
          <span className="text-white/40">$</span> {installCommand}
        </p>
        <p className="mt-4 text-[#6aa6ff]">✓ Codex · Claude Code</p>
        <p className="text-white/40">→ .molar/v10/</p>
      </div>
    ),
  },
  {
    key: "ask",
    label: t("02 · Ask", "02 · 提需求"),
    dark: true,
    content: (
      <div className="flex w-full max-w-[20rem] flex-col items-end gap-3">
        <span className="flex aspect-[16/10] w-48 items-center justify-center rounded-2xl border border-white/15 bg-white/5 text-[0.75rem] text-white/50">screenshot.png</span>
        <span className="rounded-[20px] rounded-br-md bg-white px-4 py-2.5 text-[0.9375rem] font-medium text-[#0a0a0a]">{t("Generate this page.", "生成这个页面。")}</span>
      </div>
    ),
  },
  {
    key: "use",
    label: t("03 · Real components", "03 · 真实组件"),
    dark: true,
    content: (
      <div className="molar-scope flex flex-col items-center gap-3 rounded-2xl p-6">
        <div className="flex gap-2">
          <MolarButton variant="primary">{t("New task", "新建任务")}</MolarButton>
          <MolarButton variant="outline">{t("Assign team", "分配团队")}</MolarButton>
        </div>
        <MolarButton variant="ghost">{t("Cancel", "取消")}</MolarButton>
      </div>
    ),
  },
  {
    key: "states",
    label: t("04 · States included", "04 · 自带各种状态"),
    dark: true,
    content: (
      <div className="molar-scope grid grid-cols-2 gap-x-6 gap-y-5 rounded-2xl p-6">
        {(
          [
            [t("Rest", "默认"), {}],
            [t("Hover", "悬停"), { className: "is-hover" }],
            [t("Pressed", "按下"), { className: "is-pressed" }],
            [t("Disabled", "禁用"), { disabled: true }],
          ] as const
        ).map(([label, props]) => (
          <div key={label} className="flex flex-col items-center gap-2">
            <MolarButton variant="primary" {...props}>
              {t("Submit", "提交")}
            </MolarButton>
            <span className="text-[0.75rem] text-white/50">{label}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    key: "ship",
    label: t("05 · Checked", "05 · 验收"),
    dark: true,
    content: (
      <div className="flex w-full max-w-[22rem] flex-col gap-2 rounded-[20px] border border-white/15 bg-white/10 p-5 text-left font-mono text-[0.8125rem] text-white/80 backdrop-blur-md">
        {["validate-react-output.mjs", "typecheck", "build", t("basic acceptance", "基础验收")].map((step) => (
          <p key={step} className="flex items-center gap-2">
            <span className="text-[#44dab9]">✓</span> {step}
          </p>
        ))}
      </div>
    ),
  },
];

function QuickStartGallery() {
  const t = useT();
  const SLIDES = useMemo(() => slidesFor(t), [t]);
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const next = useCallback(() => setIndex((i) => (i + 1) % SLIDES.length), [SLIDES.length]);
  const prev = useCallback(() => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length), [SLIDES.length]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // 4.2s per slide with a progress bar in the active dot; pauses off-screen, on hover and on focus.
  useEffect(() => {
    if (!visible || paused) return;
    let start: number | null = null;
    let raf = 0;
    const step = (now: number) => {
      if (start === null) start = now;
      const p = (now - start) / 4200;
      if (barRef.current) barRef.current.style.width = `${Math.min(1, p) * 100}%`;
      if (p >= 1) return next();
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [index, visible, paused, next]);

  const onPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const start = pointer.current;
    if (!start) return;
    pointer.current = null;
    const dx = e.clientX - start.x;
    if (Math.abs(dx) >= 40) return dx < 0 ? next() : prev();
    const r = e.currentTarget.getBoundingClientRect();
    if (e.clientX - r.left < r.width / 2) prev();
    else next();
  };

  return (
    <div
      ref={rootRef}
      className="relative min-h-[380px] overflow-hidden rounded-[28px] bg-coal sm:min-h-[460px] lg:h-full lg:min-h-[600px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label={t("Quick start steps", "快速上手步骤")}
    >
      {SLIDES.map((s, i) => (
        <div
          key={s.key}
          aria-hidden={i !== index}
          className={cn(
            "absolute inset-0 flex items-center justify-center p-10 transition-opacity duration-700 ease-[var(--ease-strata)]",
            s.dark ? "bg-coal" : "bg-[#f5f5f5]",
            i === index ? "opacity-100" : "opacity-0",
          )}
        >
          <span className={cn("absolute left-5 top-5 rounded-full px-3 py-1.5 text-[0.8125rem] font-medium backdrop-blur-md", s.dark ? "bg-white/10 text-white/80" : "bg-white text-[#6b6b6b]")}>{s.label}</span>
          {s.content}
        </div>
      ))}
      <div aria-hidden className="absolute inset-0 z-10 cursor-pointer touch-pan-y select-none" onPointerDown={(e) => (pointer.current = { x: e.clientX, y: e.clientY })} onPointerUp={onPointerUp} />
      <div className="absolute inset-x-0 bottom-5 z-20 flex justify-center">
        <div className="flex items-center gap-1.5 rounded-full bg-black/20 px-2.5 py-1.5 backdrop-blur-md">
          {SLIDES.map((s, i) => (
            <button
              key={s.key}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={t(`Step ${i + 1} of ${SLIDES.length}: ${s.label.split("· ")[1]}`, `第 ${i + 1} 步，共 ${SLIDES.length} 步：${s.label.split("· ")[1]}`)}
              aria-current={i === index}
              className={cn("relative h-1.5 overflow-hidden rounded-full transition-all duration-300 ease-[var(--ease-strata)]", i === index ? "w-6 bg-white/40" : "w-1.5 bg-white/45 hover:bg-white/80")}
            >
              {i === index && <span ref={barRef} aria-hidden className="absolute inset-y-0 left-0 rounded-full bg-white" style={{ width: "0%" }} />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function QuickStart() {
  const t = useT();
  return (
    <section aria-labelledby="quick-start" className="bg-bg py-12 sm:py-16">
      <Container>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:items-stretch">
          <Reveal>
            <div className="flex h-full flex-col justify-between rounded-[28px] bg-subtle p-8 sm:p-12 lg:min-h-[600px] lg:p-14">
              <div>
                <h2 id="quick-start" className="max-w-[16ch] text-[length:var(--text-h2)] font-semibold leading-[1.1] tracking-[-0.015em] text-balance">
                  {t("Install once. Ask for pages.", "装一次，然后直接要页面。")}
                </h2>
                <p className="mt-5 max-w-[38ch] text-[length:var(--text-body-lg)] leading-[1.5] text-fg-2">
                  {t(
                    "One command puts the Skill, the Molar library and its rules into your project. The model reads them itself; you only describe the page.",
                    "一条命令把 Skill、Molar 组件库和规则放进项目。模型自己读取它们，你只需要描述页面。",
                  )}
                </p>
                <ol className="mt-8 flex flex-col gap-3 text-[0.9375rem]">
                  {[t("Run the install command", "运行安装命令"), t("Open a new AI session in the project", "在项目里打开新的 AI 会话"), t("Send a screenshot or a description", "发截图或描述需求")].map((s, i) => (
                    <li key={s} className="flex items-center gap-3">
                      <span className="nums flex size-7 items-center justify-center rounded-full border border-line text-[0.8125rem] font-semibold text-fg-2">{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="mt-10">
                <CommandLine command={installCommand} tone="ink" />
              </div>
            </div>
          </Reveal>
          <Reveal delay={80} className="h-full">
            <QuickStartGallery />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ----------------------------------------------------- Live preview band */

const LIBRARY: { slug: string; icon: IconName }[] = [
  { slug: "button", icon: "arrow-right" },
  { slug: "input", icon: "search" },
  { slug: "dropdown", icon: "chevron" },
  { slug: "datepicker", icon: "calendar" },
  { slug: "table", icon: "grid" },
  { slug: "tabs", icon: "menu" },
  { slug: "toast", icon: "check" },
  { slug: "label", icon: "sparkle" },
  { slug: "nodecard", icon: "layers" },
  { slug: "checkbox", icon: "swatch" },
];

export function LiveLibrary() {
  const lang = useLang();
  const t = useT();
  const [active, setActive] = useState(0);
  const [variant, setVariant] = useState<string | null>(null);
  const [state, setState] = useState<string | null>(null);
  const raw = componentBySlug(LIBRARY[active].slug);
  const def = STAGES[LIBRARY[active].slug];
  if (!raw || !def) return null;
  const entry = localizeComponent(raw, lang);
  const v = variant ?? def.variants?.[0]?.value ?? "default";
  const states = statesFor(def, v);
  const st = state && states.some((x) => x.value === state) ? state : states[0].value;
  // Switches live inside the dark stage, so they use Molar-like dark chips.
  const chip = (on: boolean) =>
    cn(
      "inline-flex h-7 items-center rounded-full px-3 text-[0.75rem] font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-[#51a2ff]/60",
      on ? "bg-white text-[#0a0a0a]" : "bg-white/[0.07] text-white/70 hover:bg-white/[0.12] hover:text-white",
    );
  const rows: { label: string; options: { value: string; en: string; zh: string }[]; value: string; set: (x: string) => void }[] = [
    ...(def.variants && def.variants.length > 1 ? [{ label: t("Variant", "变体"), options: def.variants, value: v, set: (x: string) => setVariant(x) }] : []),
    ...(states.length > 1 ? [{ label: t("State", "状态"), options: states, value: st, set: (x: string) => setState(x) }] : []),
  ];

  return (
    <section id="preview" aria-labelledby="preview-title" className="scroll-mt-24 px-3 sm:px-4">
      <div className="mx-auto max-w-[1920px] rounded-t-[28px] bg-subtle pb-[4.75rem] pt-12 sm:pb-28 sm:pt-20">
        <Container wide>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_minmax(0,560px)] lg:items-center lg:gap-16">
            <div>
              <Reveal>
                <h2 id="preview-title" className="max-w-[20ch] text-[length:var(--text-h2)] font-semibold leading-[1.1] tracking-[-0.015em] text-balance">
                  {t("Every state, before you write code.", "写代码之前，先看到每一种状态。")}
                </h2>
                <p className="mt-4 max-w-[40ch] text-[length:var(--text-body-lg)] leading-[1.5] text-fg-2">
                  {t(
                    `Switch between ${LIBRARY.length} components here, then flip variants and states right inside the preview.`,
                    `这里可以切换 ${LIBRARY.length} 个组件，在右侧预览里直接切换变体和状态。`,
                  )}
                </p>
              </Reveal>
              <div className="mt-8 flex flex-wrap gap-2">
                {LIBRARY.map((item, i) => {
                  const c = componentBySlug(item.slug);
                  return (
                    <button
                      key={item.slug}
                      type="button"
                      aria-pressed={i === active}
                      onClick={() => {
                        setActive(i);
                        setVariant(null);
                        setState(null);
                      }}
                      className={cn(
                        "relative inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[0.875rem] font-medium outline-none transition-colors focus-visible:ring-focus",
                        i === active ? "border-inverse bg-inverse text-on-inverse" : "border-line bg-bg text-fg-2 hover:border-fg/30 hover:text-fg",
                      )}
                    >
                      <Icon name={item.icon} size={16} />
                      {c?.name}
                      {lang === "zh" && c && <span className="opacity-60">{c.nameZh}</span>}
                    </button>
                  );
                })}
                <Link
                  href="/components"
                  className="relative inline-flex items-center gap-1.5 rounded-full border border-dashed border-fg/20 px-4 py-2 text-[0.875rem] font-medium text-fg-3 transition-colors hover:border-fg/40 hover:text-fg-2"
                >
                  <Icon name="plus" size={16} />
                  {t(`${components.length - LIBRARY.length} more`, `还有 ${components.length - LIBRARY.length} 个`)}
                </Link>
              </div>
              <div key={entry.slug} className="fade-soft mt-10">
                <h3 className="max-w-[36ch] text-[length:var(--text-h3)] font-semibold leading-snug">{entry.description}</h3>
                <Link href={`/components/${entry.slug}`} className="group mt-4 inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold underline-offset-4 hover:underline">
                  {t(`${entry.name} documentation`, `${entry.name} ${entry.nameZh}文档`)}
                  <Icon name="arrow-right" size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <figure
              aria-label={t(`${entry.name} live preview`, `${entry.name} 实时预览`)}
              className="flex aspect-square w-full flex-col overflow-hidden rounded-[36px] bg-[#0b0d0e] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.35)] lg:justify-self-end"
            >
              <div key={`${entry.slug}-${v}-${st}`} className="fade-soft min-h-0 flex-1">
                <StageCanvas slug={entry.slug} variant={v} state={st} lang={lang} interactive className="h-full w-full" />
              </div>
              {rows.length > 0 && (
                <figcaption className="flex flex-col gap-3 border-t border-white/[0.08] bg-[#101112] px-5 py-4">
                  {rows.map((r) => (
                    <div key={r.label} role="group" aria-label={r.label} className="flex items-start gap-3">
                      <span className="w-10 shrink-0 pt-1.5 text-[0.75rem] font-medium text-white/40">{r.label}</span>
                      <div className="flex flex-wrap gap-1.5">
                        {r.options.map((x) => (
                          <button key={x.value} type="button" aria-pressed={x.value === r.value} onClick={() => r.set(x.value)} className={chip(x.value === r.value)}>
                            {lang === "zh" ? x.zh : x.en}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </figcaption>
              )}
            </figure>
          </div>
        </Container>
      </div>
    </section>
  );
}
