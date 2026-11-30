"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeftIcon,
  Avatar,
  BellIcon,
  Header,
  IconButton,
  NavDataIcon,
  NavImportIcon,
  NavMembersIcon,
  NavSettingsIcon,
  NavStatsIcon,
  NavWorkflowIcon,
  Navigation,
  SettingsIcon,
} from "@molar/design-system";
import type { Lang } from "@/strata/i18n";

/**
 * Shared shell pieces of the Common Layout back-office recipes (layouts.md "共用后台外壳"):
 * Header with the three top tabs, the task business Navigation and the back / task-name row content.
 * Only composes library components; layout boxes live in each screen's own CSS.
 */

const tr = (lang: Lang) => (en: string, zh: string) => (lang === "zh" ? zh : en);

export function LayoutHeader({ lang }: { lang: Lang }) {
  const t = tr(lang);
  const [tab, setTab] = useState("tasks");
  return (
    <Header
      items={[
        { key: "workbench", label: t("Workbench", "工作台") },
        { key: "tasks", label: t("Tasks", "任务中心") },
        { key: "team", label: t("Teams", "团队中心") },
      ]}
      activeKey={tab}
      onChange={setTab}
      extra={
        <>
          {/* Figma vector colors of the two header icons (same as NavHeaderDemo) */}
          <IconButton variant="default" icon={<SettingsIcon />} aria-label={t("Settings", "设置")} style={{ color: "#979797" }} />
          <IconButton variant="default" icon={<BellIcon />} aria-label={t("Notifications", "通知")} style={{ color: "#AAAAAA" }} />
          <Avatar />
        </>
      }
    />
  );
}

export type TaskNavKey = "data" | "stats" | "members" | "workflow" | "import" | "settings";

/** Pages of this docs site that implement a task Navigation entry. */
const NAV_PAGES: Partial<Record<TaskNavKey, string>> = {
  data: "data-entries",
  workflow: "workflow",
  settings: "task-settings",
};

export function TaskNavigation({ lang, active }: { lang: Lang; active: TaskNavKey }) {
  const router = useRouter();
  const t = tr(lang);
  const [key, setKey] = useState<string>(active);
  const [collapsed, setCollapsed] = useState(false);
  return (
    <Navigation
      items={[
        { key: "data", icon: <NavDataIcon />, label: t("Data entries", "数据条目") },
        { key: "stats", icon: <NavStatsIcon />, label: t("Statistics", "任务统计") },
        { key: "members", icon: <NavMembersIcon />, label: t("Members", "成员配置") },
        { key: "workflow", icon: <NavWorkflowIcon />, label: t("Workflow", "工作流") },
        { key: "import", icon: <NavImportIcon />, label: t("Import/Export", "导入导出") },
        { key: "settings", icon: <NavSettingsIcon />, label: t("Settings", "任务设置") },
      ]}
      activeKey={key}
      onChange={(next) => {
        setKey(next);
        const slug = NAV_PAGES[next as TaskNavKey];
        if (slug && next !== active) router.push(`/embed/${lang}/patterns/${slug}`);
      }}
      collapsed={collapsed}
      onCollapsedChange={setCollapsed}
    />
  );
}

/** Back arrow + task name. The arrow returns to the task list screen. */
export function BackButton({ lang, className }: { lang: Lang; className?: string }) {
  const router = useRouter();
  const t = tr(lang);
  return (
    <IconButton
      className={className}
      icon={<ArrowLeftIcon />}
      aria-label={t("Back to tasks", "返回任务列表")}
      onClick={() => router.push(`/embed/${lang}/patterns/task-list`)}
    />
  );
}

export const TASK_NAME = "Q3 电商商品图像精标";
