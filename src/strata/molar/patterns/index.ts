import type { ComponentType } from "react";
import type { Lang } from "@/strata/i18n";
import { TaskListScreen } from "./task-list";
import { DataEntriesScreen } from "./data-entries";
import { TaskSettingsScreen } from "./task-settings";
import { WorkflowScreen } from "./workflow";
import { InToolScreen } from "./in-tool";
import { ToolConfigScreen } from "./tool-config";

/** Full-page Molar screens, one per pattern. Each renders at 1440×900 inside /embed/[lang]/patterns/[slug]. */
export const PATTERN_SCREENS: Record<string, ComponentType<{ lang: Lang }>> = {
  "task-list": TaskListScreen,
  "data-entries": DataEntriesScreen,
  "task-settings": TaskSettingsScreen,
  "workflow": WorkflowScreen,
  "in-tool": InToolScreen,
  "tool-config": ToolConfigScreen,
};
