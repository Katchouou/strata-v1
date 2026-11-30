import type { Lang } from "../i18n";

/**
 * The Molar component catalog. One entry per component folder in
 * `vendor/molar-design/src/components/` that has an `index.md`; the full documentation is
 * that file (Chinese) and its translation in `src/strata/molar/docs/en/` (English).
 * Summaries here are short card texts written from those docs.
 */

export const CATEGORIES = ["Actions", "Forms", "Navigation", "Feedback", "Data Display", "Overlay", "Workflow"] as const;
export type Category = (typeof CATEGORIES)[number];
export const PURPOSES = ["Take action", "Enter data", "Navigate", "Give feedback", "Show data", "Structure content"] as const;
export type Purpose = (typeof PURPOSES)[number];

const PURPOSE_OF: Record<string, Purpose> = {
  button: "Take action", iconbutton: "Take action", actionbar: "Take action",
  input: "Enter data", field: "Enter data", checkbox: "Enter data", toggle: "Enter data", switcher: "Enter data", dropdown: "Enter data", datepicker: "Enter data", search: "Enter data", filter: "Enter data", questionnaire: "Enter data",
  header: "Navigate", navigation: "Navigate", tabs: "Navigate", pagination: "Navigate",
  toast: "Give feedback", tooltip: "Give feedback",
  table: "Show data", label: "Show data", avplayer: "Show data",
  dialog: "Structure content", sidepanel: "Structure content", nodecard: "Structure content", tool: "Structure content", toolheader: "Structure content", intool: "Structure content",
};
export const purposeOf = (slug: string): Purpose => PURPOSE_OF[slug] ?? "Structure content";

/** Which canonical playground demo shows the component (`vendor/molar-design/playground/demos/`). */
export type DemoKey =
  | "button"
  | "input"
  | "field"
  | "checkbox"
  | "switcher-toggle"
  | "tabs"
  | "toast"
  | "tooltip"
  | "dialog"
  | "table"
  | "search-filter"
  | "dropdown"
  | "datepicker"
  | "nav-header"
  | "sidepanel"
  | "nodecard"
  | "tool"
  | "intool"
  | "avplayer"
  | "questionnaire"
  | "iconbutton";

/** Components with a variant/state stage (src/strata/molar/stages.tsx). Kept here so server pages can check it. */
export const STAGE_SLUGS = ["button", "iconbutton", "input", "search", "filter", "checkbox", "toggle", "switcher", "tabs", "dropdown", "datepicker", "label", "toast", "tooltip", "nodecard", "pagination", "field", "table"];

/** Demos that need the whole viewport; they render in /embed/[lang]/demos/[demo]. */
export const FULLSCREEN_DEMOS: string[] = ["intool"];

export type ComponentEntry = {
  /** Folder name under vendor/molar-design/src/components/. */
  slug: string;
  name: string;
  nameZh: string;
  category: Category;
  /** Public exports from @molar/design-system that the docs cover. */
  exports: string[];
  summary: string;
  summaryZh: string;
  demo: DemoKey;
};

const c = (slug: string, name: string, nameZh: string, category: Category, exports: string[], demo: DemoKey, summary: string, summaryZh: string): ComponentEntry => ({
  slug,
  name,
  nameZh,
  category,
  exports,
  demo,
  summary,
  summaryZh,
});

export const components: ComponentEntry[] = [
  c("button", "Button", "按钮", "Actions", ["Button"], "button", "Triggers an action, from the single primary action to inline “add” links.", "触发一个操作，从页面唯一的主操作到行内的「添加」文字按钮。"),
  c("iconbutton", "IconButton", "图标按钮", "Actions", ["IconButton"], "iconbutton", "Icon-only button for row actions and header tools.", "纯图标按钮，用于行内操作和顶栏工具。"),
  c("actionbar", "ActionBar", "批量操作栏", "Actions", ["ActionBar"], "toast", "Floating bar for batch actions on selected table rows.", "表格选中行后出现的浮动批量操作栏。"),
  c("input", "Input", "输入框", "Forms", ["Input", "Textarea"], "input", "Single-line and multi-line text entry with prefix, suffix, clear and error states.", "单行和多行文本输入，支持前后缀、清除和错误状态。"),
  c("field", "Field", "表单项", "Forms", ["Field", "useFieldContext"], "field", "Label, required mark, description and layout around one form control.", "为单个表单控件提供标签、必填标记、说明和排布。"),
  c("checkbox", "Checkbox", "多选框 / 单选框", "Forms", ["Checkbox", "Radio"], "checkbox", "Checkbox and radio, including indeterminate “select all”.", "多选框和单选框，包含半选的「全选」状态。"),
  c("toggle", "Toggle", "开关", "Forms", ["Toggle"], "switcher-toggle", "On/off switch for settings that apply immediately.", "立即生效的设置开关。"),
  c("switcher", "Switcher", "分段切换", "Forms", ["Switcher"], "switcher-toggle", "Segmented control for switching between two to four views or modes.", "在两到四个视图或模式之间切换的分段控件。"),
  c("dropdown", "Dropdown", "下拉菜单 / 选择器", "Forms", ["Dropdown", "Menu", "Select"], "dropdown", "Menus, single and multiple Select, with search and groups.", "下拉菜单与单选、多选选择器，支持搜索和分组。"),
  c("datepicker", "DatePicker", "日期选择", "Forms", ["DatePicker", "DateRangePicker"], "datepicker", "Pick a date or a date range from a calendar popover.", "从日历浮层中选择日期或日期区间。"),
  c("search", "Search", "搜索框", "Forms", ["Search"], "search-filter", "Keyword search for lists and member pickers.", "用于列表和成员选择的关键词搜索框。"),
  c("filter", "Filter", "筛选", "Forms", ["Filter", "FilterGroup", "FilterPanel"], "search-filter", "Filter triggers and a condition panel for narrowing lists.", "收窄列表的筛选按钮和条件面板。"),
  c("questionnaire", "Questionnaire", "问卷", "Forms", ["Questionnaire"], "questionnaire", "Single, multiple and fill-in questions with follow-up questions.", "单选、多选和填空问题，支持追问的子问题。"),
  c("header", "Header", "顶部导航", "Navigation", ["Header", "Avatar"], "nav-header", "Top bar with logo, first-level navigation, settings, notifications and avatar.", "包含 Logo、一级导航、设置、通知和头像的顶栏。"),
  c("navigation", "Navigation", "左侧导航", "Navigation", ["Navigation"], "nav-header", "Left business navigation inside a task.", "任务内部的左侧业务导航。"),
  c("tabs", "Tabs", "标签页", "Navigation", ["Tabs"], "tabs", "Underlined tabs for switching sections of the same page.", "切换同一页面不同部分的下划线标签页。"),
  c("pagination", "Pagination", "分页", "Navigation", ["Pagination"], "toast", "Page through long tables.", "长表格的翻页控件。"),
  c("toast", "Toast", "轻提示", "Feedback", ["Toast", "Toaster", "toast"], "toast", "Short success, error and warning messages that dismiss themselves.", "自动消失的成功、错误和警告提示。"),
  c("tooltip", "Tooltip", "文字提示", "Feedback", ["Tooltip"], "tooltip", "Hover explanation with an optional title, rendered above overflow.", "悬停显示的说明，可带标题，不会被父容器裁掉。"),
  c("table", "Table", "表格", "Data Display", ["Table"], "table", "Rows and columns with sorting, header filters, selection and actions.", "按行列展示数据，支持排序、表头筛选、选择和操作列。"),
  c("label", "Label", "标签", "Data Display", ["Label"], "table", "Status, current-node, tool-type and text tags.", "节点状态、当前节点、工具类型和文本标签。"),
  c("avplayer", "AVPlayer", "音视频播放器", "Data Display", ["AVPlayer"], "avplayer", "Audio and video player with speed, loop, mute and fullscreen.", "支持倍速、循环、静音和全屏的音视频播放器。"),
  c("dialog", "Dialog", "对话框", "Overlay", ["Dialog", "ShareDropdown"], "dialog", "Confirmations, forms and the team share popover.", "确认、表单弹窗，以及团队分享浮层。"),
  c("sidepanel", "SidePanel", "侧边面板", "Overlay", ["SidePanel", "CollapsibleToolSidePanel"], "sidepanel", "Configuration panel beside a page or tool, in three shells.", "页面或工具旁的配置面板，有三种外壳。"),
  c("nodecard", "NodeCard", "节点卡片", "Workflow", ["NodeCard", "NodeCardIcon", "NodeFlow"], "nodecard", "Workflow nodes, start and end cards, and the vertical flow with connectors.", "工作流节点、起止卡片，以及带连线的垂直流程。"),
  c("tool", "Tool", "工具", "Workflow", ["ToolTypeIcon", "ToolItem", "DefaultToolbar", "ToolContainer", "ToolCanvas", "ToolPreview"], "tool", "Tool type icons, toolbar, containers and the drag-and-drop tool canvas.", "工具类型图标、工具栏、容器和可拖放的工具画布。"),
  c("toolheader", "ToolHeader", "工具栏", "Workflow", ["ToolHeader"], "tool", "Title bar for the tool editor: layout tabs, actions and preview.", "工具编辑页的标题栏：布局切换、操作和预览。"),
  c("intool", "InTool", "工具内组件", "Workflow", ["InToolLayout", "InToolHeader", "InToolToolbar", "InToolReviewActions", "ReviewInput"], "intool", "The annotation and review workspace: header, toolbar, canvas, side panel and review input.", "标注与审核工作台：顶栏、工具栏、画布、侧栏和审核输入框。"),
];

export const componentBySlug = (slug: string) => components.find((x) => x.slug === slug);

/** Components shown first on the home page. */
export const FLAGSHIP = ["button", "table", "nodecard", "sidepanel"];

export const libraryPackage = "@molar/design-system";
export const libraryVersion = "0.1.0";

export function localizeComponent(entry: ComponentEntry, lang: Lang) {
  return { ...entry, description: lang === "zh" ? entry.summaryZh : entry.summary };
}

export const displayName = (entry: ComponentEntry, lang: Lang) => (lang === "zh" ? `${entry.name} ${entry.nameZh}` : entry.name);

export const importLine = (entry: ComponentEntry) => `import { ${entry.exports.join(", ")} } from "${libraryPackage}";\nimport "${libraryPackage}/style.css";`;
