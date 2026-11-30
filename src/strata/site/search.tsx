"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { releases } from "../content/changelog";
import { components } from "../content/components";
import { categoryLabel } from "../content/labels";
import { localizePattern, patterns } from "../content/patterns";
import { useHref, useLang, useT } from "../i18n/context";
import { CommandMenu, type CommandItem } from "../ui/display";

const SearchContext = createContext<{ open: () => void }>({ open: () => undefined });
export const useSearch = () => useContext(SearchContext);

const FOUNDATION_SECTIONS = [
  ["color", "Color tokens", "颜色 token"],
  ["typography", "Typography", "字体排版"],
  ["spacing", "Spacing", "间距"],
  ["radius", "Radius and elevation", "圆角与层级"],
  ["border", "Border", "边框"],
  ["motion", "Motion", "动效"],
  ["layout", "Layout measurements", "布局尺寸"],
  ["icons", "Icons", "图标"],
  ["rules", "Usage rules", "使用规则"],
] as const;

/**
 * Global search over Components, Patterns and Foundations. Opens with ⌘K / Ctrl K or "/".
 * Keywords include both languages, so "按钮" and "Button" find the same page.
 */
export function SearchProvider({ children }: { children: ReactNode }) {
  const lang = useLang();
  const t = useT();
  const href = useHref();
  const [isOpen, setOpen] = useState(false);
  const router = useRouter();
  const go = useCallback(
    (path: string) => {
      setOpen(false);
      router.push(href(path));
    },
    [router, href],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && (e.target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName));
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const items = useMemo<CommandItem[]>(() => {
    const groupC = t("Components", "组件");
    const groupP = t("Patterns", "模式");
    const groupF = t("Foundations", "基础");
    const groupG = t("Guide", "指南");
    const groupR = t("Resources", "资源");
    return [
      ...components.map((c) => {
        return {
          id: `c-${c.slug}`,
          label: lang === "zh" ? `${c.name} ${c.nameZh}` : c.name,
          group: groupC,
          hint: categoryLabel(c.category, lang),
          keywords: `${c.summary} ${c.summaryZh} ${c.nameZh} ${c.exports.join(" ")} ${c.category} ${categoryLabel(c.category, "zh")}`,
          onSelect: () => go(`/components/${c.slug}`),
        };
      }),
      ...patterns.map((p) => {
        const loc = localizePattern(p, lang);
        return {
          id: `p-${p.slug}`,
          label: loc.name,
          group: groupP,
          hint: p.recipe ? "Common Layout" : t("Tool", "工具"),
          keywords: `${p.name.en} ${p.name.zh} ${p.summary.en} ${p.summary.zh} ${p.recipe ?? ""}`,
          onSelect: () => go(`/patterns/${p.slug}`),
        };
      }),
      ...FOUNDATION_SECTIONS.map(([id, en, zh]) => ({
        id: `f-${id}`,
        label: lang === "zh" ? zh : en,
        group: groupF,
        hint: "Token",
        keywords: `${en} ${zh} token foundation design 基础 设计`,
        onSelect: () => go(`/foundations#${id}`),
      })),
      { id: "g-guide", label: t("Generate a page with the Skill", "用 Skill 生成页面"), group: groupG, hint: t("Guide", "指南"), keywords: "skill prompt ai generate 生成 提示词", onSelect: () => go("/guide") },
      { id: "g-install", label: t("Install the Strata UI Skill", "安装 Strata UI Skill"), group: groupG, hint: t("Get started", "开始使用"), keywords: "npx install codex claude setup 安装", onSelect: () => go("/guide#install") },
      { id: "r-changelog", label: t("Changelog", "更新日志"), group: groupR, hint: releases[0].version, keywords: "release version 版本 更新", onSelect: () => go("/changelog") },
      { id: "r-resources", label: t("GitHub, ZIP and support", "GitHub、ZIP 和支持"), group: groupR, hint: t("Resources", "资源"), keywords: "github zip download support 下载 支持", onSelect: () => go("/resources") },
    ];
  }, [go, lang, t]);

  const value = useMemo(() => ({ open: () => setOpen(true) }), []);

  return (
    <SearchContext.Provider value={value}>
      {children}
      <CommandMenu
        open={isOpen}
        onOpenChange={setOpen}
        items={items}
        placeholder={t("Search components, patterns and foundations", "搜索组件、模式和基础（中英文都可以）")}
        footer={
          <div className="flex items-center gap-4 border-t border-line bg-subtle px-4 py-2 text-[0.6875rem] text-fg-2">
            <span>
              <Kbd>↑</Kbd> <Kbd>↓</Kbd> {t("move", "移动")}
            </span>
            <span>
              <Kbd>↵</Kbd> {t("open", "打开")}
            </span>
            <span>
              <Kbd>esc</Kbd> {t("close", "关闭")}
            </span>
          </div>
        }
      />
    </SearchContext.Provider>
  );
}

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded border border-line-strong bg-surface px-1 font-mono text-[0.6875rem] text-fg-2">{children}</kbd>;
}
