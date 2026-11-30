"use client";

import { useMemo, type ReactNode } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { CATEGORIES, components, PURPOSES, purposeOf } from "../content/components";
import { categoryLabel, purposeLabel } from "../content/labels";
import type { Lang } from "../i18n";
import { useLang, useT } from "../i18n/context";
import { Button } from "../ui/button";
import { EmptyState } from "../ui/display";
import { Input } from "../ui/forms";
import { Icon } from "../ui/icons";
import { ComponentCard } from "./cards";

type FilterKey = "purpose" | "category";

/** Filter values stay English in the URL (?category=Forms), so a link works in both languages. */
const groupsFor = (lang: Lang): { key: FilterKey; label: string; options: { value: string; label: string }[] }[] => [
  { key: "purpose", label: lang === "zh" ? "用途" : "Purpose", options: PURPOSES.map((p) => ({ value: p, label: purposeLabel(p, lang) })) },
  { key: "category", label: lang === "zh" ? "类别" : "Category", options: CATEGORIES.map((c) => ({ value: c, label: categoryLabel(c, lang) })) },
];
const FILTER_KEYS: FilterKey[] = ["purpose", "category"];
const valueOf = (c: (typeof components)[number], key: FilterKey) => (key === "purpose" ? purposeOf(c.slug) : c.category);

/** Composite components that carry most real pages, shown above the full list. */
const featured = ["table", "sidepanel"].map((slug) => components.find((c) => c.slug === slug)!);

/** Catalog with search and filters stored in the URL (?q=&category=&status=&platform=&purpose=). */
export function Catalog() {
  const lang = useLang();
  const t = useT();
  const GROUPS = useMemo(() => groupsFor(lang), [lang]);
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const q = params.get("q") ?? "";
  const selected = useMemo(() => {
    const out = {} as Record<FilterKey, string[]>;
    for (const k of FILTER_KEYS) out[k] = params.getAll(k);
    return out;
  }, [params]);
  const activeCount = Object.values(selected).reduce((n, v) => n + v.length, 0);

  const update = (mutate: (p: URLSearchParams) => void) => {
    const next = new URLSearchParams(params.toString());
    mutate(next);
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };
  const toggle = (key: FilterKey, value: string) =>
    update((p) => {
      const values = p.getAll(key);
      p.delete(key);
      (values.includes(value) ? values.filter((v) => v !== value) : [...values, value]).forEach((v) => p.append(key, v));
    });

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return components.filter((c) => {
      const haystack = `${c.name} ${c.nameZh} ${c.summary} ${c.summaryZh} ${c.exports.join(" ")} ${c.category} ${categoryLabel(c.category, "en")} ${categoryLabel(c.category, "zh")} ${purposeOf(c.slug)} ${purposeLabel(purposeOf(c.slug), "zh")}`;
      if (needle && !haystack.toLowerCase().includes(needle)) return false;
      if (selected.purpose.length && !selected.purpose.includes(purposeOf(c.slug))) return false;
      if (selected.category.length && !selected.category.includes(c.category)) return false;
      return true;
    });
  }, [q, selected]);

  const filtering = Boolean(q) || activeCount > 0;
  const clearAll = () => router.replace(pathname, { scroll: false });

  return (
    <div className="grid gap-8 lg:grid-cols-[16rem_1fr] lg:gap-12">
      <aside aria-label={t("Filters", "筛选")} className="lg:sticky lg:top-24 lg:self-start">
        <div className="flex items-center justify-between lg:mb-2">
          <p className="text-[0.9375rem] font-semibold">{t("Filters", "筛选")}</p>
          {activeCount > 0 && (
            <button type="button" onClick={() => update((p) => GROUPS.forEach((g) => p.delete(g.key)))} className="text-[0.8125rem] text-fg-2 underline-offset-4 hover:text-fg hover:underline">
              {t(`Clear ${activeCount}`, `清除 ${activeCount} 项`)}
            </button>
          )}
        </div>
        <div className="mt-3 flex flex-col gap-5 lg:mt-0">
          {GROUPS.map((g) => (
            <fieldset key={g.key}>
              <legend className="mb-2 text-[0.8125rem] font-medium text-fg">{g.label}</legend>
              <div className="flex flex-wrap gap-1.5">
                {g.options.map((o) => {
                  const on = selected[g.key].includes(o.value);
                  const count = components.filter((c) => valueOf(c, g.key) === o.value).length;
                  return (
                    <label
                      key={o.value}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[0.8125rem] font-medium transition-colors has-[:focus-visible]:ring-focus",
                        on ? "border-inverse bg-inverse text-on-inverse" : "border-line bg-bg text-fg-2 hover:border-fg/30 hover:text-fg",
                      )}
                    >
                      <input type="checkbox" checked={on} onChange={() => toggle(g.key, o.value)} className="sr-only" />
                      {o.label}
                      <span className={cn("nums text-[0.75rem]", on ? "text-on-inverse/60" : "text-fg-3")}>{count}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
      </aside>

      <div className="min-w-0">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex-1">
            <Input
              type="search"
              aria-label={t("Search components", "搜索组件")}
              placeholder={t("Search by name or export, e.g. “node” or “Select”", "按名称或导出名搜索，例如「节点」或「Select」")}
              leading={<Icon name="search" size={15} />}
              size="lg"
              value={q}
              onChange={(e) => update((p) => (e.target.value ? p.set("q", e.target.value) : p.delete("q")))}
            />
          </div>
          <p className="nums text-[0.8125rem] text-fg-2" aria-live="polite">
            {t(`${results.length} of ${components.length} components`, `共 ${components.length} 个组件，显示 ${results.length} 个`)}
          </p>
        </div>

        {filtering && (
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            {q && <Chip onRemove={() => update((p) => p.delete("q"))}>“{q}”</Chip>}
            {GROUPS.flatMap((g) =>
              selected[g.key].map((v) => (
                <Chip key={`${g.key}-${v}`} onRemove={() => toggle(g.key, v)}>
                  {g.label}{t(": ", "：")}{g.options.find((o) => o.value === v)?.label ?? v}
                </Chip>
              )),
            )}
            <span className="ml-1 text-[0.75rem] text-fg-3">{t("This view’s URL can be shared.", "可以直接分享当前页面的链接。")}</span>
          </div>
        )}

        {!filtering && (
          <section aria-labelledby="recent" className="mt-8">
            <h2 id="recent" className="text-[length:var(--text-h3)] font-semibold tracking-[-0.01em]">
              {t("Start with the composites", "先从组合组件看起")}
            </h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {featured.map((c) => (
                <ComponentCard key={c.slug} entry={c} />
              ))}
            </div>
            <h2 className="mt-12 text-[length:var(--text-h3)] font-semibold tracking-[-0.01em]">{t("All components", "全部组件")}</h2>
          </section>
        )}

        {results.length === 0 ? (
          <div className="mt-6 rounded-[28px] border border-dashed border-line-strong">
            <EmptyState
              title={q ? t(`No components match “${q}”`, `没有与“${q}”匹配的组件`) : t("No components match these filters", "没有符合这些筛选条件的组件")}
              description={t("Try a shorter search or remove the filter.", "试试更短的关键词，或移除筛选条件。")}
              icon={<Icon name="search" />}
              action={
                <Button variant="secondary" size="sm" onClick={clearAll}>
                  {t("Clear search and filters", "清除搜索和筛选")}
                </Button>
              }
            />
          </div>
        ) : (
          <div className={cn("grid gap-5 sm:grid-cols-2 xl:grid-cols-3", filtering ? "mt-6" : "mt-5")}>
            {results.map((c) => (
              <ComponentCard key={c.slug} entry={c} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Chip({ children, onRemove }: { children: ReactNode; onRemove: () => void }) {
  const t = useT();
  return (
    <span className="inline-flex h-8 items-center gap-1 rounded-full border border-line bg-subtle pl-3.5 pr-1 text-[0.8125rem] font-medium">
      {children}
      <button type="button" onClick={onRemove} aria-label={t("Remove filter", "移除筛选")} className="flex size-6 items-center justify-center rounded-full text-fg-2 hover:bg-muted hover:text-fg">
        <Icon name="close" size={12} />
      </button>
    </span>
  );
}
