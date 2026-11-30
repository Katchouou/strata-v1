"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";
import { cn } from "@/lib/utils";
import { Button, Spinner } from "./button";
import { useUiT } from "./locale";
import { forceAttr, type PreviewState, type Size } from "./types";

/* ----------------------------------------------------------------- Badge */

export type BadgeTone = "neutral" | "accent" | "success" | "warning" | "danger" | "outline";

const badgeTones: Record<BadgeTone, string> = {
  neutral: "bg-muted text-fg",
  accent: "bg-accent-soft text-accent",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
  outline: "border border-line text-fg-2",
};

/** Short status or category label. Not interactive; use a Button or Tabs for filters. */
export function Badge({ tone = "neutral", dot, children, className }: { tone?: BadgeTone; dot?: boolean; children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex h-[1.375rem] items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-[0.75rem] font-medium", badgeTones[tone], className)}>
      {dot && <span aria-hidden className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ Card */

/** Groups one topic's content on a surface. Do not nest cards inside cards. */
export function Card({
  title,
  description,
  action,
  children,
  footer,
  className,
  interactive,
  selected,
  force,
}: {
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  className?: string;
  interactive?: boolean;
  selected?: boolean;
  force?: PreviewState;
}) {
  return (
    <section
      {...forceAttr(force)}
      tabIndex={interactive ? 0 : undefined}
      aria-current={interactive && selected ? "true" : undefined}
      className={cn(
        "flex flex-col rounded-panel border bg-surface text-fg transition-[border-color,box-shadow]",
        selected ? "border-inverse ring-1 ring-inverse" : "border-line",
        interactive && "is-hover:border-line-strong is-focus:ring-focus outline-none",
        className,
      )}
    >
      {(title || action) && (
        <header className="flex items-start justify-between gap-3 px-pad pt-pad">
          <div className="min-w-0">
            {title && <h3 className="text-[0.9375rem] font-semibold tracking-[-0.01em]">{title}</h3>}
            {description && <p className="mt-0.5 text-[0.8125rem] text-fg-2">{description}</p>}
          </div>
          {action}
        </header>
      )}
      {children && <div className="px-pad py-pad text-[0.875rem]">{children}</div>}
      {footer && <footer className="border-t border-line px-pad py-3 text-[0.8125rem] text-fg-2">{footer}</footer>}
    </section>
  );
}

/* ----------------------------------------------------------------- Alert */

export type AlertTone = "info" | "success" | "warning" | "danger";

/** Persistent, in-page message about the current view. Errors that block a task belong here, not in a Toast. */
export function Alert({ tone = "info", title, children, action }: { tone?: AlertTone; title: ReactNode; children?: ReactNode; action?: ReactNode }) {
  const tones: Record<AlertTone, string> = {
    info: "border-accent/30 bg-accent-soft text-accent",
    success: "border-success/30 bg-success-soft text-success",
    warning: "border-warning/30 bg-warning-soft text-warning",
    danger: "border-danger/30 bg-danger-soft text-danger",
  };
  return (
    <div role={tone === "danger" ? "alert" : "status"} className={cn("flex items-start gap-3 rounded-panel border p-3.5", tones[tone])}>
      <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="mt-0.5 shrink-0" aria-hidden>
        <circle cx="8" cy="8" r="6.3" />
        {tone === "success" ? <path d="M5.5 8.2 7.2 9.9l3.3-3.6" strokeLinejoin="round" /> : tone === "info" ? <path d="M8 7.3v3.6M8 5v.1" /> : <path d="M8 4.8v3.7M8 11v.1" />}
      </svg>
      <div className="min-w-0 flex-1">
        <p className="text-[0.875rem] font-semibold">{title}</p>
        {children && <div className="mt-0.5 text-[0.8125rem] text-fg">{children}</div>}
      </div>
      {action}
    </div>
  );
}

/* -------------------------------------------------------------- Skeleton */

/** Placeholder that keeps layout stable while content loads. Match the shape of the real content. */
export function Skeleton({ className, rounded = "md" }: { className?: string; rounded?: "md" | "full" | "panel" }) {
  return <span aria-hidden className={cn("st-skeleton block", rounded === "full" ? "rounded-full" : rounded === "panel" ? "rounded-panel" : "rounded-md", className)} />;
}

/* ------------------------------------------------------------ Empty state */

export function EmptyState({
  title,
  description,
  action,
  icon,
  compact,
}: {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  icon?: ReactNode;
  compact?: boolean;
}) {
  return (
    <div className={cn("flex flex-col items-center justify-center text-center", compact ? "gap-2 px-4 py-6" : "gap-3 px-6 py-10")}>
      <span className="flex size-10 items-center justify-center rounded-full border border-line bg-subtle text-fg-2" aria-hidden>
        {icon ?? (
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
            <rect x="2.5" y="3.5" width="11" height="9" rx="1.5" />
            <path d="M2.5 9.5h3l1 1.5h3l1-1.5h3" />
          </svg>
        )}
      </span>
      <div>
        <p className="text-[0.9375rem] font-semibold text-fg">{title}</p>
        {description && <p className="mx-auto mt-1 max-w-[34ch] text-[0.8125rem] text-fg-2">{description}</p>}
      </div>
      {action}
    </div>
  );
}

/* ------------------------------------------------------------------ Tabs */

export type TabItem = { value: string; label: ReactNode; content?: ReactNode; disabled?: boolean; count?: number };

/** Switch between views of the same object. Arrow keys move between tabs; Tab moves into the panel. */
export function Tabs({
  items,
  value,
  defaultValue,
  onValueChange,
  size = "md",
  variant = "underline",
  force,
  className,
  "aria-label": ariaLabel,
}: {
  items: TabItem[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  size?: Size;
  variant?: "underline" | "pill";
  force?: PreviewState;
  className?: string;
  "aria-label"?: string;
}) {
  const height = { sm: "h-8 text-[0.8125rem]", md: "h-control text-[0.875rem]", lg: "h-control-lg text-[0.9375rem]" }[size];
  return (
    <BaseTabs.Root value={value} defaultValue={defaultValue ?? items[0]?.value} onValueChange={(v) => onValueChange?.(v as string)} className={className}>
      <BaseTabs.List
        aria-label={ariaLabel}
        className={cn("relative flex overflow-x-auto", variant === "underline" ? "gap-1 border-b border-line" : "flex-wrap gap-2")}
      >
        {items.map((t, i) => (
          <BaseTabs.Tab
            key={t.value}
            value={t.value}
            disabled={t.disabled}
            {...(i === 1 ? forceAttr(force) : {})}
            className={cn(
              "relative inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap px-3 font-medium text-fg-2 outline-none transition-colors",
              "is-hover:text-fg is-focus:ring-focus data-[disabled]:cursor-not-allowed data-[disabled]:opacity-40",
              variant === "underline"
                ? cn(height, "data-[active]:text-fg")
                : cn(size === "sm" ? "h-8 px-3.5 text-[0.8125rem]" : "h-9 px-4 text-[0.875rem]", "rounded-full border border-line bg-surface is-hover:border-fg/30 data-[active]:border-inverse data-[active]:bg-inverse data-[active]:text-on-inverse"),
            )}
          >
            {t.label}
            {t.count !== undefined && <span className="nums rounded-full bg-muted px-1.5 text-[0.6875rem] text-fg-2">{t.count}</span>}
          </BaseTabs.Tab>
        ))}
        {variant === "underline" && (
          <BaseTabs.Indicator className="absolute bottom-[-1px] left-[var(--active-tab-left)] h-0.5 w-[var(--active-tab-width)] bg-fg transition-[left,width] duration-200 ease-[var(--ease-strata)]" />
        )}
      </BaseTabs.List>
      {items.map((t) =>
        t.content !== undefined ? (
          <BaseTabs.Panel key={t.value} value={t.value} className="pt-4 outline-none focus-visible:ring-focus">
            {t.content}
          </BaseTabs.Panel>
        ) : null,
      )}
    </BaseTabs.Root>
  );
}

/* ------------------------------------------------------------ Breadcrumb */

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  const t = useUiT();
  return (
    <nav aria-label={t("Breadcrumb", "面包屑")}>
      <ol className="flex flex-wrap items-center gap-1.5 text-[0.8125rem] text-fg-2">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
              {last || !item.href ? (
                <span aria-current={last ? "page" : undefined} className={cn(last && "font-medium text-fg")}>
                  {item.label}
                </span>
              ) : (
                <a href={item.href} className="rounded-sm transition-colors hover:text-fg">
                  {item.label}
                </a>
              )}
              {!last && (
                <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" className="text-fg-3" aria-hidden>
                  <path d="M6 3.5 10.5 8 6 12.5" />
                </svg>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/* ------------------------------------------------------------ Pagination */

const pageList = (page: number, total: number): (number | "…")[] => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  if (page <= 4) return [1, 2, 3, 4, 5, "…", total];
  if (page >= total - 3) return [1, "…", total - 4, total - 3, total - 2, total - 1, total];
  return [1, "…", page - 1, page, page + 1, "…", total];
};

/** Move through pages of a long list. Keep it next to the data it controls. */
export function Pagination({
  page,
  total,
  onPageChange,
  disabled,
  size = "md",
  force,
}: {
  page: number;
  total: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
  size?: Size;
  force?: PreviewState;
}) {
  const t = useUiT();
  const cell = { sm: "h-control-sm min-w-control-sm text-[0.8125rem]", md: "h-control min-w-control text-[0.875rem]", lg: "h-control-lg min-w-control-lg text-[0.9375rem]" }[size];
  const btn = cn(
    cell,
    "nums inline-flex items-center justify-center rounded-control px-2 font-medium outline-none transition-colors is-hover:bg-subtle is-focus:ring-focus disabled:cursor-not-allowed disabled:opacity-40",
  );
  return (
    <nav aria-label={t("Pagination", "分页")} className="flex flex-wrap items-center gap-1">
      <button type="button" className={btn} disabled={disabled || page <= 1} onClick={() => onPageChange(page - 1)} aria-label={t("Previous page", "上一页")}>
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="M10 3.5 5.5 8l4.5 4.5" />
        </svg>
      </button>
      {pageList(page, total).map((p, i) =>
        p === "…" ? (
          <span key={`gap-${i}`} className={cn(cell, "inline-flex items-center justify-center text-fg-3")} aria-hidden>
            …
          </span>
        ) : (
          <button
            key={p}
            type="button"
            disabled={disabled}
            onClick={() => onPageChange(p)}
            aria-label={t(`Page ${p}`, `第 ${p} 页`)}
            aria-current={p === page ? "page" : undefined}
            {...(p === 2 ? forceAttr(force) : {})}
            className={cn(btn, p === page && "bg-inverse text-on-inverse is-hover:bg-inverse")}
          >
            {p}
          </button>
        ),
      )}
      <button type="button" className={btn} disabled={disabled || page >= total} onClick={() => onPageChange(page + 1)} aria-label={t("Next page", "下一页")}>
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="M6 3.5 10.5 8 6 12.5" />
        </svg>
      </button>
    </nav>
  );
}

/* ----------------------------------------------------------------- Table */

export type Column<Row> = {
  key: string;
  header: ReactNode;
  cell: (row: Row) => ReactNode;
  sortValue?: (row: Row) => string | number;
  align?: "left" | "right";
  width?: string;
};

/**
 * Compare records across the same columns. Sorting, row selection, loading, empty and
 * error states are part of the component so every table behaves the same way.
 */
export function Table<Row extends { id: string }>({
  columns,
  rows,
  caption,
  selectable,
  selected,
  onSelectedChange,
  loading,
  error,
  onRetry,
  empty,
  readOnly,
  hoverRow,
}: {
  columns: Column<Row>[];
  rows: Row[];
  caption: string;
  selectable?: boolean;
  selected?: string[];
  onSelectedChange?: (ids: string[]) => void;
  loading?: boolean;
  error?: string;
  onRetry?: () => void;
  empty?: ReactNode;
  readOnly?: boolean;
  /** Preview-only: highlight one row as hovered. */
  hoverRow?: string;
}) {
  const t = useUiT();
  const [sort, setSort] = useState<{ key: string; dir: "asc" | "desc" } | null>(null);
  const sorted = useMemo(() => {
    if (!sort) return rows;
    const col = columns.find((c) => c.key === sort.key);
    if (!col?.sortValue) return rows;
    const get = col.sortValue;
    return [...rows].sort((a, b) => {
      const x = get(a);
      const y = get(b);
      const r = x < y ? -1 : x > y ? 1 : 0;
      return sort.dir === "asc" ? r : -r;
    });
  }, [rows, columns, sort]);
  const sel = selected ?? [];
  const allSelected = rows.length > 0 && rows.every((r) => sel.includes(r.id));
  const span = columns.length + (selectable ? 1 : 0);
  const cellPad = "px-3 first:pl-pad last:pr-pad";

  return (
    <div className="w-full overflow-x-auto rounded-panel border border-line bg-surface">
      <table className="w-full min-w-[34rem] border-collapse text-left text-[0.875rem]" aria-busy={loading || undefined}>
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-subtle text-[0.8125rem] font-medium text-fg-2">
          <tr>
            {selectable && (
              <th scope="col" className="w-10 pl-pad">
                <input
                  type="checkbox"
                  aria-label={t("Select all rows", "选择所有行")}
                  checked={allSelected}
                  disabled={readOnly || loading || rows.length === 0}
                  onChange={() => onSelectedChange?.(allSelected ? [] : rows.map((r) => r.id))}
                  className="size-4 accent-[var(--st-inverse)]"
                />
              </th>
            )}
            {columns.map((c) => {
              const active = sort?.key === c.key;
              return (
                <th
                  key={c.key}
                  scope="col"
                  style={{ width: c.width }}
                  aria-sort={active ? (sort.dir === "asc" ? "ascending" : "descending") : c.sortValue ? "none" : undefined}
                  className={cn(cellPad, "h-10 font-medium", c.align === "right" && "text-right")}
                >
                  {c.sortValue ? (
                    <button
                      type="button"
                      onClick={() => setSort((s) => (s?.key === c.key ? { key: c.key, dir: s.dir === "asc" ? "desc" : "asc" } : { key: c.key, dir: "asc" }))}
                      className={cn("inline-flex items-center gap-1 rounded-sm hover:text-fg", active && "text-fg", c.align === "right" && "flex-row-reverse")}
                    >
                      {c.header}
                      <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden className={cn(!active && "opacity-40")}>
                        <path d={active && sort.dir === "desc" ? "M4 6l4 4 4-4" : "M4 10l4-4 4 4"} />
                      </svg>
                    </button>
                  ) : (
                    c.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: 4 }, (_, i) => (
              <tr key={i} className="border-t border-line">
                {selectable && <td className="h-row pl-pad" />}
                {columns.map((c) => (
                  <td key={c.key} className={cn(cellPad, "h-row")}>
                    <Skeleton className={cn("h-3", i % 2 ? "w-3/5" : "w-4/5", c.align === "right" && "ml-auto w-1/2")} />
                  </td>
                ))}
              </tr>
            ))
          ) : error ? (
            <tr className="border-t border-line">
              <td colSpan={span} className="p-pad">
                <Alert
                  tone="danger"
                  title={t("Couldn’t load rows", "无法加载数据")}
                  action={
                    onRetry && (
                      <Button size="sm" variant="secondary" onClick={onRetry}>
                        {t("Retry", "重试")}
                      </Button>
                    )
                  }
                >
                  {error}
                </Alert>
              </td>
            </tr>
          ) : sorted.length === 0 ? (
            <tr className="border-t border-line">
              <td colSpan={span}>{empty ?? <EmptyState compact title={t("No rows", "暂无数据")} description={t("Nothing matches this view yet.", "这个视图里还没有内容。")} />}</td>
            </tr>
          ) : (
            sorted.map((row) => {
              const isSel = sel.includes(row.id);
              return (
                <tr
                  key={row.id}
                  aria-selected={selectable ? isSel : undefined}
                  className={cn(
                    "border-t border-line transition-colors hover:bg-subtle",
                    hoverRow === row.id && "bg-subtle",
                    isSel && "bg-accent-soft/60 hover:bg-accent-soft",
                  )}
                >
                  {selectable && (
                    <td className="h-row pl-pad">
                      <input
                        type="checkbox"
                        aria-label={t(`Select row ${row.id}`, `选择 ${row.id} 行`)}
                        checked={isSel}
                        disabled={readOnly}
                        onChange={() => onSelectedChange?.(isSel ? sel.filter((x) => x !== row.id) : [...sel, row.id])}
                        className="size-4 accent-[var(--st-inverse)]"
                      />
                    </td>
                  )}
                  {columns.map((c) => (
                    <td key={c.key} className={cn(cellPad, "h-row", c.align === "right" && "nums text-right")}>
                      {c.cell(row)}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------- Navigation menu */

export function NavigationMenu({
  items,
  value,
  onValueChange,
  force,
  orientation = "horizontal",
}: {
  items: { value: string; label: string; badge?: string; disabled?: boolean }[];
  value: string;
  onValueChange: (value: string) => void;
  force?: PreviewState;
  orientation?: "horizontal" | "vertical";
}) {
  const t = useUiT();
  return (
    <nav aria-label={t("Primary", "主导航")}>
      <ul className={cn("flex gap-1", orientation === "vertical" ? "flex-col" : "flex-row flex-wrap items-center")}>
        {items.map((item, i) => {
          const current = item.value === value;
          return (
            <li key={item.value}>
              <a
                href={`#${item.value}`}
                aria-current={current ? "page" : undefined}
                aria-disabled={item.disabled || undefined}
                onClick={(e) => {
                  e.preventDefault();
                  if (!item.disabled) onValueChange(item.value);
                }}
                {...(i === 1 ? forceAttr(force) : {})}
                className={cn(
                  "flex h-control items-center gap-2 rounded-control px-3 text-[0.875rem] font-medium outline-none transition-colors is-focus:ring-focus",
                  current ? "bg-inverse text-on-inverse" : "text-fg-2 is-hover:bg-subtle is-hover:text-fg",
                  item.disabled && "pointer-events-none opacity-40",
                )}
              >
                {item.label}
                {item.badge && <span className="nums rounded-full bg-accent px-1.5 text-[0.6875rem] text-on-accent">{item.badge}</span>}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/* ---------------------------------------------------------- Command menu */

export type CommandItem = { id: string; label: string; group: string; hint?: string; keywords?: string; onSelect: () => void };

/** Combobox list used by the Command Menu. Exported separately so it can render inline in previews. */
export function CommandList({
  items,
  placeholder,
  query,
  onQueryChange,
  loading,
  error,
  autoFocus,
  footer,
}: {
  items: CommandItem[];
  placeholder?: string;
  query: string;
  onQueryChange: (q: string) => void;
  loading?: boolean;
  error?: string;
  autoFocus?: boolean;
  footer?: ReactNode;
}) {
  const t = useUiT();
  const listId = useId();
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLDivElement>(null);
  const q = query.trim().toLowerCase();
  const results = useMemo(
    () => (q ? items.filter((i) => `${i.label} ${i.group} ${i.keywords ?? ""}`.toLowerCase().includes(q)) : items),
    [items, q],
  );
  const groups = useMemo(() => {
    const map = new Map<string, CommandItem[]>();
    for (const r of results) map.set(r.group, [...(map.get(r.group) ?? []), r]);
    return [...map.entries()];
  }, [results]);

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(results.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      results[active]?.onSelect();
    }
  };

  let index = -1;
  return (
    <div className="flex min-h-0 flex-col">
      <div className="flex items-center gap-2 border-b border-line px-5">
        <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" className="shrink-0 text-fg-3" aria-hidden>
          <circle cx="7" cy="7" r="4.6" />
          <path d="m10.5 10.5 3 3" strokeLinecap="round" />
        </svg>
        <input
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={results[active] ? `${listId}-${results[active].id}` : undefined}
          aria-autocomplete="list"
          aria-label={placeholder ?? t("Search…", "搜索…")}
          autoFocus={autoFocus}
          value={query}
          onChange={(e) => {
            onQueryChange(e.target.value);
            setActive(0);
          }}
          onKeyDown={onKeyDown}
          placeholder={placeholder ?? t("Search…", "搜索…")}
          className="h-12 min-w-0 flex-1 bg-transparent text-[0.9375rem] text-fg outline-none placeholder:text-fg-3"
        />
        {loading && <Spinner className="text-fg-2" />}
      </div>
      <div ref={listRef} id={listId} role="listbox" aria-label={t("Results", "结果")} className="min-h-0 flex-1 overflow-y-auto p-1.5">
        {error ? (
          <div className="p-2">
            <Alert tone="danger" title={t("Search is unavailable", "搜索暂不可用")}>
              {error}
            </Alert>
          </div>
        ) : loading ? (
          <div className="flex flex-col gap-2 p-2" aria-hidden>
            {[0, 1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-8" />
            ))}
          </div>
        ) : results.length === 0 ? (
          <EmptyState
            compact
            title={t(`No results for “${query}”`, `没有找到“${query}”`)}
            description={t("Try a component name such as Button, Input, Dialog or Table.", "试试组件名，例如 Button、Input、Dialog 或 Table，也可以输入中文名。")}
          />
        ) : (
          groups.map(([group, list]) => (
            <div key={group} role="group" aria-label={group} className="pb-1">
              <p className="px-2.5 pb-1 pt-2 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-fg-3">{group}</p>
              {list.map((item) => {
                index += 1;
                const i = index;
                const isActive = i === active;
                return (
                  <div
                    key={item.id}
                    id={`${listId}-${item.id}`}
                    role="option"
                    aria-selected={isActive}
                    data-index={i}
                    onMouseMove={() => setActive(i)}
                    onClick={() => item.onSelect()}
                    className={cn(
                      "flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2 text-[0.875rem]",
                      isActive ? "bg-inverse text-on-inverse" : "text-fg",
                    )}
                  >
                    <span className="truncate">{item.label}</span>
                    {item.hint && <span className={cn("shrink-0 text-[0.75rem]", isActive ? "text-on-inverse/70" : "text-fg-3")}>{item.hint}</span>}
                  </div>
                );
              })}
            </div>
          ))
        )}
      </div>
      {footer}
    </div>
  );
}

/** Search and run commands from anywhere with ⌘K / Ctrl K. */
export function CommandMenu({
  open,
  onOpenChange,
  items,
  placeholder,
  footer,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  items: CommandItem[];
  placeholder?: string;
  footer?: ReactNode;
}) {
  const t = useUiT();
  const [query, setQuery] = useState("");
  return (
    <BaseDialog.Root
      open={open}
      onOpenChange={(o) => {
        onOpenChange(o);
        if (!o) setQuery("");
      }}
    >
      <BaseDialog.Portal>
        <BaseDialog.Backdrop className="fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm transition-opacity duration-150 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <BaseDialog.Popup className="fixed left-1/2 top-[12vh] z-[71] flex max-h-[min(34rem,76vh)] w-[min(40rem,calc(100vw-1.5rem))] -translate-x-1/2 flex-col overflow-hidden rounded-[28px] border border-line bg-surface text-fg shadow-overlay outline-none transition-[opacity,transform] duration-150 data-[ending-style]:opacity-0 data-[starting-style]:-translate-y-1 data-[starting-style]:opacity-0">
          <BaseDialog.Title className="sr-only">{t("Search Strata", "搜索 Strata")}</BaseDialog.Title>
          <CommandList items={items} query={query} onQueryChange={setQuery} placeholder={placeholder} autoFocus footer={footer} />
        </BaseDialog.Popup>
      </BaseDialog.Portal>
    </BaseDialog.Root>
  );
}
