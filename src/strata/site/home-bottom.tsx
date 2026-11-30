"use client";

/*
 * Homepage, part 2, again one nor.ma layout per section: How it works cards; the reviews card
 * with its rotating three-column strip (featured components); the comparison table with a
 * dark first column; the preset carousel (featured patterns); the Mac block with its tap demo
 * plus "Questions." (foundations + FAQ); the scroll-scrubbed reveal (Skill workflow); the
 * journal layout (changelog); and the globe band (closing CTA).
 */

import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { GlobeCanvas } from "@/components/sites/nor-ma/globe-canvas";
import { installCommand, site } from "../config";
import { changeText, releases, releaseTitle } from "../content/changelog";
import { patterns } from "../content/patterns";
import { buildPrompt, defaultInput } from "../content/skill";
import { type Tx } from "../i18n";
import { useLang, useT } from "../i18n/context";
import { Link } from "../i18n/link";
import { ComponentPreview } from "../previews/component-previews";
import { Icon } from "../ui/icons";
import { PatternCard, PatternThumb } from "./cards";
import { FaqList, type FaqItem } from "./faq";
import { Container, Day, PrimaryLink, SectionHead } from "./parts";
import { MolarScreen } from "./pattern-stage";
import { Reveal } from "./reveal";
import { useSearch } from "./search";

/* ----------------------------------------------------------- How it works */

function ChooseVisual() {
  const t = useT();
  return (
    <div className="w-full max-w-[15rem] overflow-hidden rounded-2xl border border-line bg-bg text-left shadow-[0_12px_30px_-18px_rgba(0,0,0,0.3)]">
      <div className="flex items-center gap-2 border-b border-line px-3 py-2.5 text-[0.8125rem]">
        <Icon name="search" size={14} className="text-fg-3" />
        <span>{t("node", "节点")}</span>
        <span className="h-4 w-px animate-pulse bg-fg" aria-hidden />
      </div>
      <div className="p-1.5 text-[0.8125rem]">
        <p className="flex items-center justify-between rounded-lg bg-inverse px-2.5 py-1.5 text-on-inverse">
          {t("NodeCard", "NodeCard 节点卡片")} <span className="text-[0.6875rem] opacity-70">{t("Workflow", "工作流")}</span>
        </p>
        <p className="flex items-center justify-between px-2.5 py-1.5">
          {t("SidePanel", "SidePanel 侧边面板")} <span className="text-[0.6875rem] text-fg-3">{t("Overlay", "浮层")}</span>
        </p>
        <p className="flex items-center justify-between px-2.5 py-1.5">
          {t("Workflow", "工作流")} <span className="text-[0.6875rem] text-fg-3">{t("Pattern", "模式")}</span>
        </p>
      </div>
    </div>
  );
}

function GenerateVisual() {
  const t = useT();
  return (
    <pre className="w-full max-w-[16rem] overflow-hidden whitespace-pre-wrap rounded-2xl bg-coal p-4 text-left font-mono text-[0.6875rem] leading-[1.7] text-white/80">
      {t(`Generate this page.\n(screenshot attached)\n\n`, `生成这个页面。\n（附截图）\n\n`)}
      <span className="text-[#6aa6ff]">{t("→ 10 Molar components\n→ validate · typecheck · build ✓", "→ 10 个 Molar 组件\n→ 校验 · 类型检查 · 构建 ✓")}</span>
    </pre>
  );
}

export function HowItWorks() {
  const t = useT();
  const { open } = useSearch();
  const steps: { title: string; text: string; visual: ReactNode }[] = [
    { title: t("Choose", "选择"), text: t("Find the component or layout that matches your page.", "找到和页面对应的组件或布局。"), visual: <ChooseVisual /> },
    {
      title: t("Compose", "组合"),
      text: t("Start from a live layout built with the library.", "从用组件库搭好的真实布局开始。"),
      visual: <PatternThumb slug="workflow" className="w-full max-w-[17rem] shadow-[0_12px_30px_-18px_rgba(0,0,0,0.5)]" />,
    },
    { title: t("Generate", "生成"), text: t("Send a screenshot or a sentence to the Skill.", "把截图或一句话发给 Skill。"), visual: <GenerateVisual /> },
  ];
  const chip = "select-none rounded-full bg-subtle px-2.5 py-1 text-[0.8125rem] font-medium text-fg transition-colors hover:bg-muted";

  return (
    <section id="how" aria-labelledby="how-title" className="scroll-mt-24 bg-bg py-24 sm:py-32">
      <Container>
        <Reveal>
          <SectionHead
            id="how-title"
            title={t("Look things up as you need them.", "按需查找参考。")}
            intro={t("Adding something to a page or generating a new one? Find the component, layout or rule you need here.", "想给页面加东西，或要生成新页面时，在这里找需要的组件、布局和规范。")}
          />
        </Reveal>
        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 110}>
              <div className="group flex h-full flex-col overflow-hidden rounded-[36px] border border-line bg-bg transition-colors duration-300 ease-[var(--ease-strata)] hover:border-fg/20">
                <div className="p-7">
                  <span className="nums flex size-7 items-center justify-center rounded-full border border-line text-[0.8125rem] font-semibold text-fg-2 transition-colors group-hover:border-fg/40 group-hover:text-fg">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-[length:var(--text-h3)] font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-[1.45] text-fg-2">{s.text}</p>
                </div>
                <div className="relative min-h-[240px] w-full flex-1 overflow-hidden border-t border-line bg-subtle">
                  <div className="absolute inset-0 flex items-center justify-center p-6 transition-transform duration-[600ms] ease-[var(--ease-strata)] group-hover:scale-[1.05]">{s.visual}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <p className="mt-12 flex flex-wrap items-center justify-center gap-2 text-[0.9375rem] text-fg-3">
            {t("Or start from", "也可以从这里开始")}
            <button type="button" onClick={open} className={chip}>
              {t("⌘K search", "⌘K 搜索")}
            </button>
            <a href={site.libraryRepo} target="_blank" rel="noreferrer" className={chip}>
              {t("Molar source", "Molar 源码")}
            </a>
            <Link href="/guide#install" className={chip}>
              npx
            </Link>
          </p>
        </Reveal>
        <Reveal delay={160}>
          <div className="mt-8 flex justify-center">
            <PrimaryLink href="/components">{t("Browse components", "浏览组件")}</PrimaryLink>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* -------------------------------------------------------- Pattern carousel */

export function PatternRail() {
  const t = useT();
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollBy = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("figure");
    track.scrollLeft += dir * (card ? card.getBoundingClientRect().width + 16 : 360);
  };
  const gutter = "max(1.5rem, calc((100vw - 1040px) / 2 + 1.5rem))";
  const gutterSm = "max(2rem, calc((100vw - 1040px) / 2 + 2rem))";

  return (
    <section aria-labelledby="patterns-title" className="overflow-hidden bg-bg py-12 sm:py-16">
      <Container>
        <Reveal>
          <SectionHead
            id="patterns-title"
            title={t("A pattern for each kind of page.", "每类页面都有对应的模式。")}
            intro={t(
              "Every pattern is a live 1440 × 900 page built only from Molar components. Four of them are the library’s official Common Layouts.",
              "每个模式都是只用 Molar 组件搭建的 1440 × 900 真实页面，其中四个是组件库官方的 Common Layout。",
            )}
            action={
              <div className="hidden items-center gap-2 sm:flex">
                {([-1, 1] as const).map((d) => (
                  <button
                    key={d}
                    type="button"
                    aria-label={d < 0 ? t("Previous patterns", "上一组模式") : t("Next patterns", "下一组模式")}
                    onClick={() => scrollBy(d)}
                    className="flex size-11 items-center justify-center rounded-full border border-line bg-bg text-fg transition-colors hover:border-fg/40"
                  >
                    <Icon name="chevron-right" size={16} className={d < 0 ? "rotate-180" : undefined} />
                  </button>
                ))}
              </div>
            }
          />
        </Reveal>
        <Reveal delay={80}>
          <div className="ml-[calc(-50vw+50%)] mr-[calc(-50vw+50%)] w-screen">
            <div
              ref={trackRef}
              className="mt-12 flex snap-x gap-4 overflow-x-auto scroll-smooth pb-2 [&::-webkit-scrollbar]:hidden sm:[padding-left:var(--g-sm)] sm:[padding-right:var(--g-sm)] sm:[scroll-padding-left:var(--g-sm)]"
              style={{ scrollbarWidth: "none", paddingLeft: gutter, paddingRight: gutter, scrollPaddingLeft: gutter, ["--g-sm" as string]: gutterSm } as CSSProperties}
            >
              {patterns.map((p) => (
                <PatternCard key={p.slug} pattern={p} className="w-[280px] shrink-0 snap-start sm:w-[340px]" />
              ))}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* ---------------------------------------------- Tokens demo + questions */

const faqFor = (t: Tx): FaqItem[] => [
  {
    q: t("What exactly gets installed?", "到底会安装什么？"),
    a: t(
      "Project-level Skill entries for Codex and/or Claude Code, plus the full package in .molar/v10/: the page-generation Skill, the Molar component library with docs and playground, fallback icons and a test case. Project dependencies are not changed.",
      "Codex 和 / 或 Claude Code 的项目级 Skill 入口，以及 .molar/v10/ 里的完整原包：页面生成 Skill、带文档和 playground 的 Molar 组件库、补充图标和一个测试用例。不会改项目依赖。",
    ),
    icon: "package",
  },
  {
    q: t("What do I need to run the installer?", "运行安装命令需要什么？"),
    a: t("Node.js 18+, npm, Git and a system unzip tool: unzip on macOS and Linux, tar.exe on Windows.", "Node.js 18+、npm、Git 和系统解压工具：macOS / Linux 用 unzip，Windows 用 tar.exe。"),
    icon: "code",
  },
  {
    q: t("Do I have to name components in my request?", "需求里要写组件名吗？"),
    a: t("No. Describe the page or send a screenshot. The Skill picks components from the docs and only asks when the answer would change business meaning, permissions or an important flow.", "不用。描述页面或发截图即可。Skill 会按文档挑选组件，只在会改变业务含义、权限或重要流程时才追问。"),
    icon: "sparkle",
  },
  {
    q: t("What does it deliver by default?", "默认交付什么？"),
    a: t("Molar React / TypeScript code whose delivery folder is the app root. HTML or Figma only when you ask for them; a screenshot that looks static doesn’t switch the mode.", "Molar React / TypeScript 代码，交付目录本身就是应用根目录。只有你明确要求时才交付 HTML 或 Figma；截图看起来像静态页面也不会自动切换。"),
    icon: "layers",
  },
  {
    q: t("Will it invent fields or flows?", "它会编造字段或流程吗？"),
    a: t("No. Visible copy, fields, states, navigation and records must come from your material or screenshot. Sample data in the library examples is never treated as a requirement.", "不会。页面上的文案、字段、状态、导航和数据必须来自你的材料或截图。组件库样例里的数据不会被当成需求。"),
    icon: "book",
  },
  {
    q: t("Does the library have a light theme?", "组件库有浅色主题吗？"),
    a: t("No. Molar is a dark-theme library; its color tokens are exported from the team’s Figma variables. This site is light, and every live component sits on Molar’s own dark surface.", "没有。Molar 是深色主题组件库，颜色 token 由团队的 Figma 变量导出。这个网站是浅色的，所有真实组件都放在 Molar 自己的深色背景上展示。"),
    icon: "swatch",
  },
  {
    q: t("How is a result checked?", "结果怎么验收？"),
    a: t("First static checks (validate-react-output.mjs, typecheck, build), then one basic acceptance of component calls, states, events and layout at 1440 × 900. Full visual regression runs only when you ask for it.", "先做静态校验（validate-react-output.mjs、类型检查、构建），再在 1440 × 900 下做一次基础验收：组件调用、状态、事件和布局。完整视觉回归只在你要求时进行。"),
    icon: "check",
  },
  {
    q: t("Can I use it without npx?", "不用 npx 可以吗？"),
    a: t("Yes. Download the ZIP and give it, with your request, to any model that can read files.", "可以。下载 ZIP，和需求一起交给能读文件的模型。"),
    icon: "feed",
  },
];

export function Questions() {
  const t = useT();
  const FAQ = useMemo(() => faqFor(t), [t]);
  return (
    <div className="bg-bg px-3 sm:px-4">
      <div className="mx-auto max-w-[1920px] overflow-hidden rounded-[28px] bg-subtle">
        <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24 py-12 sm:py-16">
          <Container>
            <Reveal>
              <SectionHead id="faq-title" title={t("Questions.", "常见问题。")} />
            </Reveal>
            <Reveal delay={80}>
              <FaqList items={FAQ} className="mt-12" />
            </Reveal>
          </Container>
        </section>
      </div>
    </div>
  );
}

/* --------------------------------------------- Skill, scroll-scrubbed */

/** The reference scrubs a video with scroll; here scroll types the Skill prompt and the page assembles. */
export function SkillScroll() {
  const lang = useLang();
  const t = useT();
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  const prompt = useMemo(() => `${installCommand}\n\n${buildPrompt({ ...defaultInput({ pattern: "workflow", lang }), screenshot: true }, lang)}`, [lang]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const raf = requestAnimationFrame(() => setP(1));
      return () => cancelAnimationFrame(raf);
    }
    let raf = 0;
    const tick = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const total = Math.max(1, r.height - window.innerHeight);
      const v = Math.min(1, Math.max(0, -r.top / total));
      setP((prev) => (Math.abs(prev - v) > 0.002 ? v : prev));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  const typedShare = 0.08 + 0.92 * Math.min(1, p / 0.55);
  const typed = prompt.slice(0, Math.round(typedShare * prompt.length));
  const pageP = Math.min(1, Math.max(0, (p - 0.4) / 0.4));

  return (
    <section ref={ref} aria-labelledby="skill-title" className="relative h-[220vh] bg-bg">
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <Container wide className="grid flex-1 grid-cols-1 content-center gap-6 pt-20 sm:grid-cols-2 sm:gap-8">
          {/* Both panels share the page preview's 1440:900 frame, so they are always the same height. */}
          <div className="flex aspect-[1440/900] min-h-[15rem] flex-col overflow-hidden rounded-[20px] bg-coal p-5 sm:min-h-0 sm:p-6">
            <p className="mb-3 flex shrink-0 items-center justify-between font-mono text-[0.75rem] text-white/40">
              <span>{t("strata-ui-skill · request", "strata-ui-skill · 需求")}</span>
              <span className="nums">{Math.round(typedShare * 100)}%</span>
            </p>
            {/* Newest lines stay in view: content is pinned to the bottom and overflows upward. */}
            <div className="flex min-h-0 flex-1 flex-col justify-end overflow-hidden">
              <pre aria-hidden className="whitespace-pre-wrap font-mono text-[0.75rem] leading-[1.7] text-white/85 sm:text-[0.8125rem]">
                {typed}
                <span className="ml-0.5 inline-block h-3.5 w-2 translate-y-0.5 animate-pulse bg-white/70" />
              </pre>
            </div>
            <p className="sr-only">{prompt}</p>
          </div>
          <div className="hidden overflow-hidden rounded-[20px] sm:block" style={{ opacity: pageP, transform: `translateY(${(1 - pageP) * 28}px) scale(${0.96 + 0.04 * pageP})` }}>
            <MolarScreen slug="workflow" interactive={false} />
          </div>
        </Container>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[26vh] bg-gradient-to-t from-bg to-transparent" />
        <div className="relative flex flex-col items-center gap-5 px-6 pb-10 sm:pb-14">
          <h2 id="skill-title" className="text-center text-[length:var(--text-h2)] font-semibold tracking-[-0.015em] text-balance">
            {t("Generate your first page.", "生成你的第一个页面。")}
          </h2>
          <PrimaryLink href="/guide?pattern=workflow#builder" icon="sparkle">
            {t("Create a custom request", "去生成自定义需求")}
          </PrimaryLink>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------- Changelog journal */

export function ChangelogJournal() {
  const lang = useLang();
  const t = useT();
  const [latest, ...rest] = releases;
  const items = rest.slice(0, 4).map((r) => ({
    href: "/changelog",
    tag: r.version.startsWith("Skill") ? "Skill" : t("Release", "版本"),
    date: r.date,
    title: `${r.version} · ${releaseTitle(r, lang)}`,
    slug: r.changes.find((c) => c.component)?.component ?? "toolheader",
  }));

  return (
    <section aria-labelledby="journal-title" className="bg-bg py-12 sm:py-16">
      <Container>
        <Reveal>
          <SectionHead
            id="journal-title"
            title={t("Changelog.", "更新日志。")}
            intro={t("Installer, kit and Skill releases.", "安装器、测试包和 Skill 的版本记录。")}
            action={
              <Link href="/changelog" className="group inline-flex items-center gap-1.5 text-[0.875rem] font-medium text-fg-2 transition-colors hover:text-fg">
                {t("Read all", "查看全部")}
                <Icon name="arrow-right" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            }
          />
        </Reveal>
        <div className="mt-12 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <Reveal delay={80}>
            <Link className="group block" href="/changelog">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[24px] bg-[#0b0d0e]">
                <div inert aria-hidden className="absolute inset-0 transition-transform duration-[600ms] ease-[var(--ease-strata)] group-hover:scale-[1.04]">
                  <ComponentPreview slug="table" className="h-full w-full" pad={32} />
                </div>
                <span className="absolute bottom-3.5 left-3.5 rounded-full bg-bg px-3 py-1 text-[0.78rem] font-semibold shadow-[0_2px_8px_rgba(0,0,0,0.12)] ring-1 ring-fg/5">{latest.version}</span>
                <span className="absolute bottom-3.5 right-3.5 rounded-full bg-bg px-3 py-1 text-[0.78rem] font-medium text-fg-2 shadow-[0_2px_8px_rgba(0,0,0,0.12)] ring-1 ring-fg/5">
                  {t(`${latest.changes.length} changes`, `${latest.changes.length} 项变更`)}
                </span>
              </div>
              <h3 className="mt-5 max-w-[24ch] text-[length:var(--text-h3)] font-semibold leading-[1.15] tracking-[-0.015em]">{releaseTitle(latest, lang)}</h3>
              <p className="mt-2.5 line-clamp-2 max-w-[54ch] text-[1rem] leading-[1.5] text-fg-2">{latest.changes.map((c) => changeText(c, lang)).join(lang === "zh" ? "" : " ")}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-[0.875rem] font-semibold">
                {t("Read", "阅读")}
                <Icon name="arrow-right" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </Reveal>
          <Reveal delay={140}>
            <div className="flex flex-col">
              {items.map((it, i) => (
                <Link key={it.title} href={it.href} className={cn("group flex items-start gap-4 py-5", i > 0 && "border-t border-line")}>
                  <div className="relative flex aspect-square w-[4.5rem] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#0b0d0e] sm:w-24">
                    <div inert aria-hidden className="absolute inset-0 transition-transform duration-[600ms] group-hover:scale-[1.04]">
                      <ComponentPreview slug={it.slug} className="h-full w-full" pad={8} min={0} />
                    </div>
                  </div>
                  <div className="min-w-0 pt-0.5">
                    <div className="flex items-center gap-2 text-[0.75rem] text-fg-3">
                      <span className="rounded-full border border-line px-2 py-0.5 font-medium text-fg-2">{it.tag}</span>
                      {it.date && <Day iso={it.date} />}
                    </div>
                    <h3 className="mt-2 line-clamp-2 text-[1.0625rem] font-semibold leading-snug tracking-[-0.01em]">{it.title}</h3>
                  </div>
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------- Globe CTA */

export function GlobeCta() {
  const t = useT();
  return (
    <section aria-labelledby="cta-title" className="bg-bg px-3 py-12 sm:px-4 sm:py-16">
      <Reveal>
        <div className="relative mx-auto flex min-h-[70vh] max-w-[1920px] flex-col justify-center overflow-hidden rounded-[28px] sm:min-h-[78vh]">
          <GlobeCanvas className="absolute inset-0 z-0" />
          <Container className="relative z-10 flex w-full flex-col items-center py-24 text-center">
            <h2 id="cta-title" className="max-w-[16ch] text-[length:var(--text-h2)] font-semibold leading-[1.05] tracking-[-0.015em] text-white text-balance">
              {t("Install once. Generate the next page.", "装一次，下一个页面直接生成。")}
            </h2>
            <p className="mt-4 max-w-[40ch] text-[length:var(--text-body-lg)] text-white/70">{t("One command sets up the Skill and the Molar library for Codex and Claude Code.", "一条命令为 Codex 和 Claude Code 装好 Skill 和 Molar 组件库。")}</p>
            <PrimaryLink href="/guide#install" tone="paper" className="mt-8">
              {t("Get started", "开始使用")}
            </PrimaryLink>
            <a href={site.github} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[0.8125rem] font-medium text-white/70 transition-colors hover:bg-white/10 hover:text-white">
              <Icon name="github" size={14} /> strata-ui-skill
            </a>
          </Container>
        </div>
      </Reveal>
    </section>
  );
}
