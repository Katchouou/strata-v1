import fs from "node:fs";
import path from "node:path";

/**
 * Molar foundations. Color tokens are read from the library's tokens.css at build time, so
 * this page always matches the vendored library. Other values are measured from the
 * component CSS and the Common Layout recipe (vendor/molar-design/references/common-layout/).
 */

export type Token = { name: string; value: string };
export type TokenGroup = { id: string; en: string; zh: string; tokens: Token[] };

const GROUPS: { id: string; en: string; zh: string; match: RegExp }[] = [
  { id: "foreground", en: "Neutral · foreground", zh: "中性 · 前景", match: /system-neutral-foreground|overlay-disabled-foreground/ },
  { id: "background", en: "Neutral · background", zh: "中性 · 背景", match: /system-neutral-background|table-row-background|overlay-hover/ },
  { id: "stroke", en: "Neutral · stroke", zh: "中性 · 描边", match: /system-neutral-stroke/ },
  { id: "brand", en: "Brand", zh: "品牌", match: /system-brand/ },
  { id: "status", en: "Status", zh: "状态", match: /system-status/ },
  { id: "node", en: "Workflow node status", zh: "工作流节点状态", match: /primitive-node-status/ },
  { id: "tool", en: "Tool types", zh: "工具类型", match: /primitive-tool-/ },
  { id: "palette", en: "Neutral palette (primitive)", zh: "中性色板（原子层）", match: /primitive-neutral-\d/ },
];

export function readColorTokens(): TokenGroup[] {
  const css = fs.readFileSync(path.join(process.cwd(), "vendor/molar-design/src/styles/tokens.css"), "utf8");
  const tokens = [...css.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)].map((m) => ({ name: m[1], value: m[2].trim() }));
  return GROUPS.map((g) => ({ id: g.id, en: g.en, zh: g.zh, tokens: tokens.filter((t) => g.match.test(t.name)) })).filter((g) => g.tokens.length);
}

export const typeScale = [
  { size: "12 / 18", weight: "400", en: "Default body, table cells, inputs, buttons (71 uses in component CSS)", zh: "默认正文、表格单元格、输入框、按钮（组件 CSS 中 71 处）" },
  { size: "14 / 22", weight: "500", en: "Panel and dialog titles, header navigation (21 uses)", zh: "面板和弹窗标题、顶栏导航（21 处）" },
  { size: "10", weight: "400", en: "Pills, counters and dense meta (7 uses)", zh: "药丸、计数和高密度辅助信息（7 处）" },
  { size: "16", weight: "600", en: "Large dialog title (1 use)", zh: "大号弹窗标题（1 处）" },
];

export const radii = [
  { px: 8, en: "Buttons, inputs, cards, tables, dialogs (61 uses)", zh: "按钮、输入框、卡片、表格、弹窗（61 处）" },
  { px: 4, en: "Small controls and tool items (10)", zh: "小控件和工具项（10 处）" },
  { px: 6, en: "Menu rows and chips (9)", zh: "菜单行和小标签（9 处）" },
  { px: 2, en: "Checkbox and micro elements (8)", zh: "多选框和微元素（8 处）" },
  { px: 16, en: "Side panels and floating shells (7)", zh: "侧边面板和浮层外壳（7 处）" },
  { px: 999, en: "Labels, avatars, toggles (8)", zh: "标签、头像、开关（8 处）" },
];

export const layout = [
  { name: "Viewport", value: "1440 × 900", en: "Measured design baseline; wider screens adapt.", zh: "实测设计基准，更宽的屏幕自适应。" },
  { name: "Page margin", value: "20", en: "Around the app shell.", zh: "应用外壳四周。" },
  { name: "Header", value: "52", en: "Top bar height.", zh: "顶栏高度。" },
  { name: "Main gap", value: "12", en: "Between navigation and main content.", zh: "导航与主内容之间。" },
  { name: "Navigation", value: "162", en: "Business navigation width inside a task.", zh: "任务内业务导航宽度。" },
  { name: "Workflow panel", value: "250", en: "Config panel, inset 8 from the canvas edges.", zh: "配置面板，距画布边缘 8。" },
];

/** Gap values by frequency in the component CSS. */
export const spacing = [
  { px: 4, uses: 33, en: "Icon to text, inside chips", zh: "图标与文字、小标签内部" },
  { px: 6, uses: 14, en: "Menu rows, compact groups", zh: "菜单行、紧凑分组" },
  { px: 8, uses: 45, en: "Default gap between controls", zh: "控件之间的默认间距" },
  { px: 12, uses: 10, en: "Form label to control; main area gap", zh: "表单标签与控件；主区间距" },
  { px: 16, uses: 9, en: "Sections inside panels", zh: "面板内的分区" },
  { px: 20, uses: 3, en: "Page margin", zh: "页面边距" },
];

export const borders = [
  { token: "--molar-system-neutral-stroke-1", value: "#242628", uses: 32, en: "Hairlines: tables, cards, panels, inputs", zh: "细线：表格、卡片、面板、输入框" },
  { token: "--molar-system-neutral-stroke-2", value: "#323638", uses: 5, en: "Stronger dividers and outline buttons", zh: "较强的分隔线和描边按钮" },
  { token: "--system-brand-stroke-focus", value: "rgba(81,162,255,.5)", uses: 3, en: "Focus ring, as a 2px box-shadow", zh: "焦点光圈，以 2px box-shadow 实现" },
];

export const motion = [
  { name: ".12s ease", uses: 45, en: "Hover and press color changes", zh: "悬停和按下的颜色变化" },
  { name: ".22s cubic-bezier(.4,0,.2,1)", uses: 5, en: "Sliding indicators (tabs, switcher)", zh: "滑动指示条（标签页、分段切换）" },
  { name: ".3s ease", uses: 6, en: "Panel collapse and larger moves", zh: "面板折叠等较大的位移" },
  { name: "m-fade-in / m-dialog-in / m-toast-in", uses: 0, en: "Enter animations for overlays, dialogs and toasts", zh: "浮层、弹窗和轻提示的进场动画" },
];
