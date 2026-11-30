import type { Lang } from "../i18n";

/**
 * Page patterns. Each one is a full 1440×900 screen built only from Molar components
 * (src/strata/molar/patterns/<slug>.tsx). The four `recipe` patterns are the library's own
 * Common Layout pages (vendor/molar-design/references/common-layout/layouts.md). `playground`
 * patterns are the library's own example pages (vendor/molar-design/playground/). Only add
 * patterns that exist in the library or the Skill; don't invent pages.
 */

type Bi = { en: string; zh: string };
type BiList = { en: string[]; zh: string[] };

export type PatternSource = "common-layout" | "playground";

export type PatternRaw = {
  slug: string;
  name: Bi;
  summary: Bi;
  source: PatternSource;
  /** Common Layout recipe id, for the four official layouts. */
  recipe?: string;
  scenarios: BiList;
  /** Molar component folder slugs, in reading order. */
  components: string[];
  /** Interactions wired in the live screen. */
  interactions: BiList;
  /** Layout measurements and rules. */
  layout: BiList;
  /** Default text the request builder starts from. */
  goal: Bi;
};

export type PatternEntry = {
  slug: string;
  name: string;
  nameEn: string;
  summary: string;
  source: PatternSource;
  recipe?: string;
  scenarios: string[];
  components: string[];
  interactions: string[];
  layout: string[];
  goal: string;
};

const SHELL: BiList = {
  en: ["1440 × 900 baseline, page margin 20", "Header 52 high, main gap 12", "Business navigation 162 wide"],
  zh: ["1440 × 900 基准，页面边距 20", "顶栏高 52，主区间距 12", "业务导航宽 162"],
};

const raw: PatternRaw[] = [
  {
    slug: "task-list",
    name: { en: "Task Overview", zh: "任务总览" },
    summary: { en: "The task center: every task with its status, progress and owner, filtered and paged.", zh: "任务中心：所有任务的状态、进度和负责人，可筛选、可分页。" },
    source: "common-layout",
    recipe: "task-list",
    scenarios: { en: ["Landing page after sign-in", "Finding a task to open or manage"], zh: ["登录后的首页", "查找要打开或管理的任务"] },
    components: ["header", "tabs", "search", "filter", "button", "table", "label", "pagination", "iconbutton"],
    interactions: { en: ["Header navigation", "Status tabs and filters narrow the table", "Paging"], zh: ["顶栏导航切换", "状态标签页和筛选收窄表格", "翻页"] },
    layout: { en: ["1440 × 900 baseline, page margin 20", "Header 52 high, main gap 12", "No business navigation on this page"], zh: ["1440 × 900 基准，页面边距 20", "顶栏高 52，主区间距 12", "这个页面没有业务导航"] },
    goal: { en: "Task managers see every annotation task and open or manage one.", zh: "任务管理员查看所有标注任务，并打开或管理其中一个。" },
  },
  {
    slug: "data-entries",
    name: { en: "In-task Data Entries", zh: "任务内列表" },
    summary: { en: "Inside a task: data entries with their node, status, annotator and reviewer.", zh: "进入任务后：每条数据所在节点、状态、标注员和审核员。" },
    source: "common-layout",
    recipe: "data-entries",
    scenarios: { en: ["Tracking entries through the workflow", "Assigning or reviewing a batch"], zh: ["跟踪数据在工作流中的进度", "分配或审核一个批次"] },
    components: ["header", "navigation", "tabs", "filter", "table", "label", "checkbox", "actionbar", "pagination"],
    interactions: { en: ["Business navigation", "Batch selection with the action bar", "Filters and paging"], zh: ["业务导航切换", "批量选择并出现操作栏", "筛选和翻页"] },
    layout: SHELL,
    goal: { en: "Task managers track data entries by node and status inside one task.", zh: "任务管理员在一个任务内按节点和状态跟踪数据条目。" },
  },
  {
    slug: "task-settings",
    name: { en: "Task Settings", zh: "任务设置" },
    summary: { en: "Task configuration grouped into sections, edited in place.", zh: "按分组排列的任务配置，原地编辑。" },
    source: "common-layout",
    recipe: "task-settings",
    scenarios: { en: ["Changing a task’s basic info and rules", "Reviewing configuration before launch"], zh: ["修改任务的基本信息和规则", "上线前检查配置"] },
    components: ["header", "navigation", "field", "input", "dropdown", "toggle", "checkbox", "button"],
    interactions: { en: ["Fields, selects and toggles update the form state", "Save feedback"], zh: ["字段、选择器和开关更新表单状态", "保存反馈"] },
    layout: SHELL,
    goal: { en: "Task managers adjust a task’s settings.", zh: "任务管理员调整任务配置。" },
  },
  {
    slug: "workflow",
    name: { en: "Workflow", zh: "工作流" },
    summary: { en: "The task’s node flow with a side panel for node and team configuration.", zh: "任务的节点流程，配合侧边面板配置节点和团队。" },
    source: "common-layout",
    recipe: "workflow",
    scenarios: { en: ["Designing the annotation → review flow", "Assigning teams to nodes"], zh: ["设计标注到审核的流程", "为节点分配团队"] },
    components: ["header", "navigation", "nodecard", "sidepanel", "field", "input", "switcher", "checkbox", "toggle", "button"],
    interactions: {
      en: ["Click a node to select it; click it again to deselect", "A blank canvas click clears the selection; dragging doesn’t", "Enter and Space select like a click", "The panel follows the selection and keeps typed values"],
      zh: ["点击节点选中，再点一次取消", "点击画布空白处清空选择，拖动不会", "Enter 和空格与点击一致", "配置面板随选择显示，已填数据保留"],
    },
    layout: { en: ["Shell: margin 20, header 52, gap 12, navigation 162", "Config panel 250 wide at right 8 / top 8 / bottom 8", "Zoom bar bottom-left"], zh: ["外壳：边距 20、顶栏 52、间距 12、导航 162", "配置面板宽 250，位于右 8 / 上 8 / 下 8", "缩放栏在左下"] },
    goal: { en: "Task managers configure the workflow nodes and the team on each node.", zh: "任务管理员配置工作流节点和每个节点的团队。" },
  },
  {
    slug: "in-tool",
    name: { en: "In-tool Annotation", zh: "工具内标注" },
    summary: { en: "The annotation workspace: canvas content, frame-by-frame labels in the side panel, and submit or reject.", zh: "标注工作台：画布内容、侧栏里逐帧的标签，以及提交或打回。" },
    source: "playground",
    scenarios: { en: ["Annotating one data entry inside the tool", "Revising labels a reviewer sent back"], zh: ["在工具内标注一条数据", "修订被审核打回的标签"] },
    components: ["intool", "tool", "sidepanel", "pagination", "toast"],
    interactions: {
      en: [
        "The header switcher toggles Annotate and Read-only",
        "Header and left toolbar: document, reset, save, settings, help, info",
        "Abandon, reject and submit in the header",
        "Side panel switches Annotate and Revise; hover a label row to lock, hide or delete it",
        "The frame bar pages through 32 frames",
        "Drag the side panel edge right to collapse it to 36; drag left or click its top icon to restore",
      ],
      zh: [
        "顶栏切换器在「标注」和「只读」之间切换",
        "顶栏和左侧工具栏：文档、重置、保存、设置、帮助、信息",
        "顶栏的放弃、打回、提交标注",
        "侧栏在「标注」和「修订」之间切换；悬停标签行可锁定、隐藏或删除",
        "底部帧数条可在 32 帧之间翻页",
        "向右拖侧栏边界收为 36；向左拖或点击顶部图标恢复",
      ],
    },
    layout: {
      en: ["Header 40 high, left toolbar 36 wide", "Canvas fills the rest; collapsible right side panel", "Frame bar under the canvas"],
      zh: ["顶栏高 40，左侧工具栏宽 36", "画布自适应占满剩余空间，右侧为可折叠侧栏", "帧数条在画布下方"],
    },
    goal: { en: "Annotators label one data entry inside the tool, frame by frame, and submit it.", zh: "标注员在工具内逐帧标注一条数据并提交。" },
  },
  {
    slug: "tool-config",
    name: { en: "Tool Configuration", zh: "工具配置" },
    summary: { en: "Lay out the tool: drag containers and components onto the canvas, then set each one in the side panel.", zh: "配置工具布局：把容器和组件拖到画布上，再在侧栏里逐个设置。" },
    source: "playground",
    scenarios: { en: ["Setting up the annotation tool for a new task", "Adding a questionnaire to the tool"], zh: ["为新任务配置标注工具", "给工具添加问卷"] },
    components: ["toolheader", "tool", "sidepanel", "questionnaire", "field", "input", "toggle", "dialog", "toast"],
    interactions: {
      en: [
        "Drag a container or component from the left onto the canvas; drag inside or across containers to move or swap",
        "Select a container, then click a component on the left to append it",
        "Fill and Waterfall switch the canvas layout; Waterfall adds a 1.0–3.0 canvas height and Fit",
        "Preview shows real content; delete and preview are disabled while the canvas is empty",
        "Delete / Backspace, Esc, Ctrl/⌘+C and Ctrl/⌘+V on the selected item",
        "The side panel edits the selected component; with nothing selected it shows the questionnaire settings (add question, sub-question, delete)",
      ],
      zh: [
        "从左侧把容器或组件拖到画布上；在容器内或跨容器拖动可移动或交换",
        "选中容器后点击左侧组件，按顺序添加到这个容器",
        "填充和瀑布切换画布布局；瀑布模式下可调画布高度 1.0–3.0 和适应",
        "预览显示真实内容；画布为空时删除和预览禁用",
        "对选中项可用 Delete / Backspace、Esc、Ctrl/⌘+C、Ctrl/⌘+V",
        "侧栏编辑选中的组件；没有选中时显示问卷设置（新增问题、子问题、删除）",
      ],
    },
    layout: {
      en: ["Page margin 20; ToolHeader 52 high, gap 12", "Toolbar 150 wide on the left, canvas in the middle", "Config side panel on the right"],
      zh: ["页面边距 20；ToolHeader 高 52，间距 12", "左侧工具栏宽 150，画布居中", "右侧为组件设置侧栏"],
    },
    goal: { en: "Task managers lay out the annotation tool and its questionnaire for a task.", zh: "任务管理员为任务配置标注工具布局和问卷。" },
  },
];

const pick = (lang: Lang) => <T,>(v: { en: T; zh: T }) => (lang === "zh" ? v.zh : v.en);

export function localizePattern(p: PatternRaw, lang: Lang): PatternEntry {
  const t = pick(lang);
  return {
    slug: p.slug,
    name: t(p.name),
    nameEn: p.name.en,
    summary: t(p.summary),
    source: p.source,
    recipe: p.recipe,
    scenarios: t(p.scenarios),
    components: p.components,
    interactions: t(p.interactions),
    layout: t(p.layout),
    goal: t(p.goal),
  };
}

export const patterns = raw;
export const patternBySlug = (slug: string) => raw.find((p) => p.slug === slug);
