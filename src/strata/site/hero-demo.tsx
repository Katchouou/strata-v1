"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Button, Label, MoreIcon, IconButton, PlusIcon, Search, Table, Tabs, Toast, type LabelCurrentNode, type LabelNodeStatus, type TableColumn } from "@molar/design-system";
import { cn } from "@/lib/utils";
import { useT } from "../i18n/context";

/**
 * Hero demo (V0's assembly animation, rebuilt with Molar): real library components appear one
 * at a time and compose a task list, then a toast confirms the page. Loops; pausable; static
 * under reduced motion.
 */
const STEPS = ["Tabs", "Search", "Button", "Stats", "Table", "Label", "Toast"] as const;

type Row = { id: string; name: string; node: LabelCurrentNode; status: LabelNodeStatus; count: number };
const ROWS: Row[] = [
  { id: "1", name: "Q3 电商商品图像精标", node: "review", status: "active", count: 12840 },
  { id: "2", name: "街景点云分割", node: "annotation", status: "paused", count: 3260 },
  { id: "3", name: "客服语音转写", node: "acceptance", status: "completed", count: 9120 },
];

function Region({ index, step, label, children, className }: { index: number; step: number; label: string; children: ReactNode; className?: string }) {
  const shown = step >= index;
  const active = step === index;
  return (
    <div
      className={cn(
        "relative rounded-[10px] transition-[opacity,transform,box-shadow] duration-500 ease-[var(--ease-strata)]",
        shown ? "translate-y-0 opacity-100" : "translate-y-1.5 opacity-0",
        active && "shadow-[0_0_0_2px_#51a2ff]",
        className,
      )}
    >
      {active && <span className="absolute -top-2.5 right-2 z-10 rounded bg-[#006aff] px-1.5 py-0.5 font-mono text-[10px] font-medium leading-none text-white">{label}</span>}
      {children}
    </div>
  );
}

export function HeroDemo() {
  // Start fully composed so the first screen always shows real UI, then replay the assembly.
  const [step, setStep] = useState<number>(STEPS.length);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(mq.matches);
    const raf = requestAnimationFrame(apply);
    mq.addEventListener("change", apply);
    return () => {
      cancelAnimationFrame(raf);
      mq.removeEventListener("change", apply);
    };
  }, []);

  useEffect(() => {
    if (paused || reduced) return;
    const id = window.setTimeout(() => setStep((s) => (s >= STEPS.length + 1 ? 0 : s + 1)), step >= STEPS.length ? 2600 : 900);
    return () => window.clearTimeout(id);
  }, [step, paused, reduced]);

  const t = useT();
  const s = reduced ? STEPS.length : step;
  const columns: TableColumn<Row>[] = [
    { key: "name", title: t("Task", "任务名称"), dataIndex: "name" },
    { key: "node", title: t("Current node", "当前节点"), render: (r) => (s >= 5 ? <Label type="current-node" status={r.node} /> : <span className="text-[#5c5c63]">—</span>) },
    { key: "status", title: t("Status", "状态"), render: (r) => (s >= 5 ? <Label type="node-status" status={r.status} /> : <span className="text-[#5c5c63]">—</span>) },
    { key: "count", title: t("Entries", "数据量"), type: "number", render: (r) => r.count.toLocaleString("en-US") },
    { key: "actions", title: t("Actions", "操作"), type: "actions", width: 56, render: () => <IconButton icon={<MoreIcon />} aria-label={t("More", "更多")} /> },
  ];
  const stats: [string, string][] = [
    [t("Tasks in progress", "进行中任务"), "12"],
    [t("Entries today", "今日产出"), "2,486"],
    [t("First-pass rate", "一次通过率"), "94.2%"],
  ];

  return (
    <figure className="relative" aria-label={t("Molar components assembling into a task list", "Molar 组件逐个拼成一个任务列表")}>
      <div className="overflow-hidden rounded-[24px] border border-white/15 bg-[#0b0d0e] shadow-[0_0_60px_-10px_rgb(0_0_0/0.35),0_30px_60px_-20px_rgb(0_0_0/0.35)]">
        <div className="flex items-center justify-between gap-2 border-b border-[#242628] bg-[#101112] px-4 py-2.5">
          <span className="flex gap-1" aria-hidden>
            <span className="size-2 rounded-full bg-[#323638]" />
            <span className="size-2 rounded-full bg-[#323638]" />
            <span className="size-2 rounded-full bg-[#323638]" />
          </span>
          <span className="font-mono text-[11px] text-[#8894ae]" aria-live="polite">
            {s < STEPS.length ? t(`Composing · ${STEPS[s]}`, `正在组合 · ${STEPS[s]}`) : t("Composed from 7 Molar components", "由 7 个 Molar 组件组成")}
          </span>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? t("Play the composition demo", "播放组合演示") : t("Pause the composition demo", "暂停组合演示")}
            className="flex size-6 items-center justify-center rounded text-[#8894ae] hover:bg-white/10 hover:text-white"
          >
            {paused ? (
              <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden>
                <path d="M5 3.5v9l7-4.5z" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" width="12" height="12" fill="currentColor" aria-hidden>
                <path d="M4.5 3.5h2.5v9H4.5zM9 3.5h2.5v9H9z" />
              </svg>
            )}
          </button>
        </div>
        <div inert className="molar-scope flex flex-col gap-3 p-4 sm:p-5">
          <Region index={0} step={s} label="Tabs" className="self-start">
            <Tabs
              items={[
                { key: "all", label: t("All", "全部") },
                { key: "doing", label: t("In progress", "进行中") },
                { key: "done", label: t("Completed", "已完成") },
              ]}
              activeKey="doing"
            />
          </Region>
          <div className="flex items-center gap-2">
            <Region index={1} step={s} label="Search" className="w-[260px]">
              <Search placeholder={t("Search task ID, name or creator", "搜索任务 ID、名称或创建人")} />
            </Region>
            <Region index={2} step={s} label="Button" className="ml-auto">
              <Button variant="primary" icon={<PlusIcon />}>
                {t("New task", "新建任务")}
              </Button>
            </Region>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {stats.map(([k, v]) => (
              <Region key={k} index={3} step={s} label="Stats">
                <div className="rounded-lg border border-[#242628] bg-[#17191a] px-4 py-3">
                  <p className="text-[12px] text-[#8894ae]">{k}</p>
                  <p className="mt-1 font-[Inter] text-[20px] font-semibold leading-tight text-[#f2f2f2]">{v}</p>
                </div>
              </Region>
            ))}
          </div>
          <Region index={4} step={s} label="Table">
            <Table columns={columns} dataSource={ROWS} rowKey="id" />
          </Region>
        </div>
      </div>
      <div
        className={cn(
          "molar-scope absolute right-4 top-[3.6rem] transition-[opacity,transform] duration-500 ease-[var(--ease-strata)]",
          s >= 6 ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
        )}
        style={{ background: "transparent" }}
        aria-hidden={s < 6}
      >
        <Toast status="success">{t("Page generated · 7 components", "页面已生成 · 7 个组件")}</Toast>
      </div>
    </figure>
  );
}
