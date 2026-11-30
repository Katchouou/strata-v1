"use client";

import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { site } from "../config";
import { releases, releaseTitle } from "../content/changelog";
import { useLang, usePlainPathname, useT } from "../i18n/context";
import { Link } from "../i18n/link";
import { Tooltip, TooltipProvider } from "../ui/button";
import { Drawer, ToastProvider } from "../ui/overlay";
import { Icon, type IconName } from "../ui/icons";
import { LangMenu, LangPills } from "./lang-switch";
import { SearchProvider, useSearch } from "./search";

export const NAV: { href: string; en: string; zh: string; icon: IconName }[] = [
  { href: "/components", en: "Components", zh: "组件", icon: "grid" },
  { href: "/patterns", en: "Patterns", zh: "模式", icon: "layers" },
  { href: "/foundations", en: "Foundations", zh: "基础", icon: "swatch" },
  { href: "/guide", en: "Guide", zh: "指南", icon: "book" },
  { href: "/resources", en: "Resources", zh: "资源", icon: "feed" },
];

const BAR_HEIGHT = 32;

/** Strata wordmark, set in Suisse like the reference's NORMA mark. */
export function Wordmark({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  return (
    <span className={cn("text-[1.0625rem] font-medium leading-none tracking-[0.02em]", onDark ? "text-white [text-shadow:0_1px_3px_rgb(0_0_0/0.35)]" : "text-fg", className)}>
      STRATA
    </span>
  );
}

/** The reference's 32px coal announcement bar, here pointing at the latest release. */
function AnnouncementBar() {
  const lang = useLang();
  const t = useT();
  const latest = releases[0];
  return (
    <div className="flex items-center justify-center gap-2 overflow-hidden bg-coal px-4 text-center text-[0.8125rem] font-medium text-[#e3e3e3]" style={{ height: BAR_HEIGHT }}>
      <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-[#3d8bfd]" />
      <span className="truncate">
        {t(`${latest.version} is out`, `${latest.version} 已发布`)}
        <span aria-hidden className="mx-2 text-[#e3e3e3]/40">
          ·
        </span>
        <Link href="/changelog" className="underline-offset-4 hover:underline">
          {releaseTitle(latest, lang)}
        </Link>
      </span>
    </div>
  );
}

/**
 * The reference's fixed header: logo pill, centered nav pill (here ending in Search and
 * the language menu), and the right-hand pair (nor.ma's EN + Order, here GitHub + Get started). It slides up with the page until it docks, and is dark glass over the home hero.
 */
function Header() {
  const lang = useLang();
  const t = useT();
  const pathname = usePlainPathname();
  const { open: openSearch } = useSearch();
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrollY(window.scrollY);
    };
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // The home hero is a light lit-wall surface now, so the header is always the light version.
  const dark = false;
  const top = Math.max(0, 28 + BAR_HEIGHT - scrollY);
  // No backdrop blur in the dark state: the hero behind is a flat color, and Chrome repaints a
  // blurred backdrop only inside the hovered item's rect, which leaves a visible seam.
  const pill = cn("flex items-center rounded-full transition-colors", dark ? "bg-white/15" : "border border-line bg-bg/80 backdrop-blur-md");
  const item = (isActive: boolean) =>
    cn(
      "flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[0.875rem] font-medium transition-colors",
      dark
        ? cn("text-white/85 [text-shadow:0_1px_3px_rgb(0_0_0/0.35)] hover:bg-white/15 hover:text-white", isActive && "bg-white/15 text-white")
        : cn("text-fg-2 hover:bg-fg/5 hover:text-fg", isActive && "bg-fg/5 text-fg"),
    );
  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`) || (href === "/resources" && pathname.startsWith("/changelog"));
  const searchLabel = t("Search components, patterns and foundations", "搜索组件、模式和基础");
  const getStarted = t("Get started", "开始使用");

  return (
    <header className="fixed inset-x-0 z-50" style={{ top }}>
      <div className="mx-auto grid h-16 w-full max-w-[1040px] grid-cols-[1fr_auto] items-center px-6 sm:px-8 lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label={t(`${site.name} home`, `${site.name} 首页`)} className={cn(pill, "h-10 justify-self-start px-4")}>
          <Wordmark onDark={dark} />
        </Link>

        <nav aria-label={t("Main", "主导航")} className={cn(pill, "hidden h-10 justify-self-center p-1 lg:flex")}>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined} className={item(active(n.href))}>
              <Icon name={n.icon} size={15} />
              {lang === "zh" ? n.zh : n.en}
            </Link>
          ))}
          <span aria-hidden className={cn("mx-1 h-4 w-px", dark ? "bg-white/25" : "bg-line")} />
          <Tooltip content={t("Search · ⌘K", "搜索 · ⌘K")} side="bottom">
            <button type="button" onClick={openSearch} aria-label={searchLabel} className={cn(item(false), "px-2")}>
              <Icon name="search" size={15} />
            </button>
          </Tooltip>
          <LangMenu iconOnly className={cn(item(false), "px-2", dark ? "data-[popup-open]:bg-white/15" : "data-[popup-open]:bg-fg/5")} />
        </nav>

        <div className="flex items-center gap-2 justify-self-end">
          <button type="button" onClick={openSearch} aria-label={searchLabel} className={cn(pill, "size-10 justify-center lg:hidden", dark ? "text-white" : "text-fg")}>
            <Icon name="search" size={16} />
          </button>
          <Drawer
            open={menuOpen}
            onOpenChange={setMenuOpen}
            title={t("Menu", "菜单")}
            trigger={
              <button type="button" aria-label={t("Open menu", "打开菜单")} className={cn(pill, "size-10 justify-center lg:hidden", dark ? "text-white" : "text-fg")}>
                <Icon name="menu" size={16} />
              </button>
            }
          >
            <nav aria-label={t("Main (mobile)", "主导航（移动端）")}>
              <ul className="flex flex-col gap-1">
                {[{ href: "/", en: "Home", zh: "首页", icon: "grid" as IconName }, ...NAV, { href: "/changelog", en: "Changelog", zh: "更新日志", icon: "feed" as IconName }].map((n) => (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={pathname === n.href ? "page" : undefined}
                      className={cn("flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[0.9375rem] font-medium", pathname === n.href ? "bg-fg/5 text-fg" : "text-fg-2 hover:bg-fg/5 hover:text-fg")}
                    >
                      <Icon name={n.icon} size={15} />
                      {lang === "zh" ? n.zh : n.en}
                    </Link>
                  </li>
                ))}
                <li>
                  <a href={site.github} target="_blank" rel="noreferrer" className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[0.9375rem] font-medium text-fg-2 hover:bg-fg/5 hover:text-fg">
                    <Icon name="github" size={15} />
                    GitHub
                  </a>
                </li>
              </ul>
              <div className="mt-5 flex flex-col gap-2 rounded-2xl bg-subtle p-3">
                <span className="text-[0.8125rem] font-medium text-fg-2">{t("Language", "语言")}</span>
                <LangPills />
              </div>
            </nav>
          </Drawer>
          <div className="flex items-center gap-2">
            <Tooltip content={`GitHub · v${site.version}`} side="bottom">
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer"
                aria-label={t(`${site.name} on GitHub, version ${site.version}`, `GitHub 上的 ${site.name}，版本 ${site.version}`)}
                className={cn(pill, "hidden size-10 justify-center lg:inline-flex", dark ? "text-white hover:bg-white/25" : "text-fg hover:border-fg/30")}
              >
                <Icon name="github" size={16} />
              </a>
            </Tooltip>
            <Link
              href="/guide#install"
              className={cn(
                "relative z-[1] inline-flex h-10 items-center justify-center whitespace-nowrap rounded-full px-4 text-[0.875rem] font-medium transition-colors",
                dark ? "bg-white text-[#0a0a0a] hover:bg-white/90" : "bg-inverse text-on-inverse hover:bg-inverse/85",
              )}
            >
              {getStarted}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

/** The reference's floating "% Get 10% off" pill, repurposed as a search shortcut. */
function FloatingSearch() {
  const t = useT();
  const { open } = useSearch();
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    return () => cancelAnimationFrame(raf);
  }, []);
  const label = t("Search the library", "搜索组件库");
  return (
    <button
      type="button"
      onClick={open}
      aria-label={label}
      className={cn(
        "fixed bottom-4 left-4 z-[60] inline-flex items-center gap-2 rounded-full border border-line bg-bg/90 py-2.5 pl-3 pr-4 text-[0.8125rem] font-medium text-fg shadow-lg backdrop-blur-md transition-all duration-300 ease-[var(--ease-strata)] hover:bg-bg",
        shown ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
      )}
    >
      <span className="flex size-5 items-center justify-center rounded-full bg-inverse text-[0.625rem] font-bold text-on-inverse">⌘</span>
      {label}
    </button>
  );
}

const COLUMNS: { en: string; zh: string; links: { href: string; en: string; zh: string; external?: boolean }[] }[] = [
  {
    en: "Library",
    zh: "组件库",
    links: [
      { href: "/components", en: "Components", zh: "组件" },
      { href: "/patterns", en: "Patterns", zh: "模式" },
      { href: "/foundations", en: "Foundations", zh: "基础" },
      { href: "/guide", en: "Skill guide", zh: "Skill 指南" },
    ],
  },
  {
    en: "Resources",
    zh: "资源",
    links: [
      { href: "/changelog", en: "Changelog", zh: "更新日志" },
      { href: "/foundations#icons", en: "Icons", zh: "图标" },
      { href: "/foundations#rules", en: "Usage rules", zh: "使用规则" },
    ],
  },
  {
    en: "Company",
    zh: "关于",
    links: [
      { href: "/resources#about", en: "About", zh: "关于我们" },
      { href: "/resources#contribute", en: "Contribute", zh: "参与贡献" },
      { href: "/resources#support", en: "Support", zh: "支持" },
    ],
  },
  {
    en: "Elsewhere",
    zh: "外部链接",
    links: [
      { href: site.github, en: "GitHub", zh: "GitHub", external: true },
      { href: site.libraryRepo, en: "Molar library", zh: "Molar 组件库", external: true },
      { href: site.zip, en: "Download ZIP", zh: "下载 ZIP", external: true },
    ],
  },
];

/** In the reference's email-pill slot: a link to the release page (there is no mailing list). */
function ReleaseNotesLink() {
  const t = useT();
  return (
    <a
      href={site.releases}
      target="_blank"
      rel="noreferrer"
      className="mt-6 inline-flex h-11 items-center gap-2 rounded-full border border-line ps-5 pe-1.5 text-[0.9375rem] text-fg-2 transition-colors hover:border-fg/30 hover:text-fg"
    >
      {t("Release notes on GitHub", "在 GitHub 查看发布说明")}
      <span className="inline-flex h-8 items-center rounded-full bg-inverse px-3.5 text-[0.875rem] font-medium text-on-inverse">v10</span>
    </a>
  );
}

function Footer() {
  const lang = useLang();
  const t = useT();
  return (
    <footer className="bg-bg py-16 sm:py-20">
      <div className="mx-auto w-full max-w-[1040px] px-6 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2.4fr] lg:gap-16">
          <div className="max-w-sm">
            <Wordmark className="text-[1.25rem]" />
            <p className="mt-4 text-[0.9375rem] leading-[1.5] text-fg-2">{lang === "zh" ? site.taglineZh : site.tagline}</p>
            <ReleaseNotesLink />
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <LangMenu openUp />
              <span className="nums inline-flex h-10 items-center gap-1.5 rounded-full border border-line bg-bg/80 px-3 text-[0.8125rem] font-medium text-fg-2">
                <Icon name="package" size={14} />v{site.version}
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
            {COLUMNS.map((col) => (
              <div key={col.en}>
                <p className="text-[0.8125rem] font-semibold text-fg">{lang === "zh" ? col.zh : col.en}</p>
                <ul className="mt-3.5 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.en}>
                      {l.external ? (
                        <a href={l.href} target="_blank" rel="noreferrer" className="text-[0.875rem] text-fg-2 transition-colors hover:text-fg">
                          {lang === "zh" ? l.zh : l.en}
                        </a>
                      ) : (
                        <Link href={l.href} className="text-[0.875rem] text-fg-2 transition-colors hover:text-fg">
                          {lang === "zh" ? l.zh : l.en}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6 text-[0.8125rem] text-fg-3">
          <span>{t(`© 2026 ${site.name}. Demo library: package, repository and Figma links are placeholders.`, `© 2026 ${site.name}。演示用组件库：npm 包、代码仓库和 Figma 链接均为占位地址。`)}</span>
          <span className="flex flex-wrap gap-x-5 gap-y-1">
            <Link className="transition-colors hover:text-fg" href="/resources#about">
              {t("License", "许可证")}
            </Link>
            <Link className="transition-colors hover:text-fg" href="/resources#support">
              {t("Support", "支持")}
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const t = useT();
  return (
    <TooltipProvider>
      <ToastProvider>
        <SearchProvider>
          <a href="#main" className="sr-only z-[100] rounded-full bg-inverse px-4 py-2 text-on-inverse focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
            {t("Skip to content", "跳到主要内容")}
          </a>
          <AnnouncementBar />
          <Header />
          <main id="main" className="min-h-[60vh]">
            {children}
          </main>
          <Footer />
          <FloatingSearch />
        </SearchProvider>
      </ToastProvider>
    </TooltipProvider>
  );
}
