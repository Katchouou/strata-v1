import { joinList, type Lang } from "../i18n";
import { componentBySlug, components } from "./components";
import { localizePattern, patternBySlug } from "./patterns";

/**
 * Request builder for the Strata UI Skill (V0's structured builder, adapted to the real kit).
 * The Skill reads plain language; this only helps write a complete request. Defaults follow
 * the kit README: Molar React / TypeScript delivery, 1440×900 target, basic acceptance.
 */

export type Delivery = "react" | "html" | "figma";

export type GeneratePageInput = {
  goal: string;
  pageType: string;
  pattern?: string;
  /** Molar component folder slugs the page should use. */
  components: string[];
  delivery: Delivery;
  screenshot: boolean;
  requiredStates: string[];
  accessibility: string[];
  output: string[];
};

export const ALL_STATES = ["loading", "empty", "error", "success", "hover", "focus", "disabled"];
export const DEFAULT_A11Y = ["keyboard-accessible controls", "visible focus states"];
export const DEFAULT_OUTPUT = ["Runnable app", "Reused components", "Page-level additions", "Business assumptions", "Unverified parts"];

const zhLabels: Record<string, string> = {
  loading: "加载中",
  empty: "空",
  error: "错误",
  success: "成功",
  hover: "悬停",
  focus: "聚焦",
  disabled: "禁用",
  "keyboard-accessible controls": "支持键盘操作的控件",
  "visible focus states": "可见的焦点状态",
  "Runnable app": "可运行的应用",
  "Reused components": "复用了哪些组件",
  "Page-level additions": "页面层补充实现",
  "Business assumptions": "业务假设",
  "Unverified parts": "未验证的部分",
};
export const skillLabel = (value: string, lang: Lang) => (lang === "zh" ? (zhLabels[value] ?? value) : value);

export const deliveryLabel = (d: Delivery, lang: Lang) =>
  lang === "zh"
    ? { react: "Molar React / TypeScript（默认）", html: "独立 HTML", figma: "Figma 可编辑设计" }[d]
    : { react: "Molar React / TypeScript (default)", html: "Standalone HTML", figma: "Editable Figma design" }[d];

/** The template on /guide, with [placeholders] to fill in. */
export const PROMPT_TEMPLATE: Record<Lang, string> = {
  en: `Generate a [page type] for [who uses it and what they must get done].
Use the [pattern name] pattern and Molar components only.
Fields, states and flows come from [your material or the attached screenshot].
Include loading, empty, error and disabled states.
Target 1440 × 900; wider screens adapt.
Report reused components, page-level additions, assumptions and anything unverified.`,
  zh: `为[谁在用、要完成什么]生成一个[页面类型]。
使用[模式名称]模式，只使用 Molar 组件。
字段、状态和流程以[你的材料或附上的截图]为准。
包含加载中、空、错误和禁用状态。
目标视口 1440 × 900，更宽的屏幕自适应。
说明复用了哪些组件、页面层补充了什么、业务假设和未验证的部分。`,
};

export function defaultInput(opts: { pattern?: string; component?: string; lang?: Lang } = {}): GeneratePageInput {
  const lang = opts.lang ?? "en";
  const raw = opts.pattern ? patternBySlug(opts.pattern) : undefined;
  const loc = raw ? localizePattern(raw, lang) : undefined;
  const comps = raw ? raw.components : opts.component && componentBySlug(opts.component) ? [opts.component] : ["header", "navigation", "table", "label", "button"];
  return {
    goal: loc?.goal ?? (lang === "zh" ? "任务管理员查看并处理数据条目" : "task managers who review and act on data entries"),
    pageType: loc?.name ?? (lang === "zh" ? "列表页" : "list page"),
    pattern: raw?.slug,
    components: comps,
    delivery: "react",
    screenshot: false,
    requiredStates: ["loading", "empty", "error", "disabled"],
    accessibility: [...DEFAULT_A11Y],
    output: [...DEFAULT_OUTPUT],
  };
}

const nameOf = (slug: string) => componentBySlug(slug)?.name ?? slug;

/** Turns the structured input into the request text to send to the Skill. */
export function buildPrompt(input: GeneratePageInput, lang: Lang = "en"): string {
  const raw = input.pattern ? patternBySlug(input.pattern) : undefined;
  const zh = lang === "zh";
  const lines: string[] = [];
  const goal = input.goal.trim().replace(/[.。]+$/, "");
  const lower = (x: string) => (zh ? x : x.charAt(0).toLowerCase() + x.slice(1));
  if (input.screenshot) lines.push(zh ? "生成这个页面。（附截图）" : "Generate this page. (screenshot attached)", "");
  if (zh) {
    lines.push(`为${goal}生成一个${input.pageType}。`, "");
    if (raw) lines.push(`使用「${localizePattern(raw, "zh").name}」模式${raw.recipe ? `（Common Layout 配方 ${raw.recipe}）` : ""}。`);
    lines.push("只使用 @molar/design-system 的以下组件：");
    for (const c of input.components) lines.push(`- ${nameOf(c)}`);
    lines.push("", "字段、状态和流程以我的需求" + (input.screenshot ? "和截图" : "") + "为准，不要编造。");
    if (input.delivery !== "react") lines.push(`交付方式：${deliveryLabel(input.delivery, "zh")}。`);
    lines.push("目标视口 1440 × 900，更宽的屏幕自适应。");
    if (input.requiredStates.length) lines.push(`包含${joinList(input.requiredStates.map((s) => skillLabel(s, "zh")), "zh")}状态。`);
    if (input.accessibility.length) lines.push(`保证${joinList(input.accessibility.map((s) => skillLabel(s, "zh")), "zh")}。`);
    lines.push("", "交付时说明：");
    input.output.forEach((o, i) => lines.push(`${i + 1}. ${skillLabel(o, "zh")}`));
    return lines.join("\n");
  }
  lines.push(`Generate a ${lower(input.pageType).replace(/ page$/i, "")} page for ${lower(goal)}.`, "");
  if (raw) lines.push(`Use the ${raw.name.en} pattern${raw.recipe ? ` (Common Layout recipe ${raw.recipe})` : ""}.`);
  lines.push("Use only these components from @molar/design-system:");
  for (const c of input.components) lines.push(`- ${nameOf(c)}`);
  lines.push("", `Fields, states and flows come from my request${input.screenshot ? " and the screenshot" : ""}; don't invent any.`);
  if (input.delivery !== "react") lines.push(`Deliver as: ${deliveryLabel(input.delivery, "en")}.`);
  lines.push("Target 1440 × 900; wider screens adapt.");
  if (input.requiredStates.length) lines.push(`Include ${joinList(input.requiredStates, "en")} states.`);
  if (input.accessibility.length) lines.push(`Ensure ${joinList(input.accessibility, "en")}.`);
  lines.push("", "When you deliver, list:");
  input.output.forEach((o, i) => lines.push(`${i + 1}. ${o}`));
  return lines.join("\n");
}

export function buildInputJson(input: GeneratePageInput): string {
  return JSON.stringify(input, null, 2);
}

/** Checks the request before it is sent, mirroring what the Skill's basic acceptance looks at. */
export function validationChecklist(input: GeneratePageInput, lang: Lang = "en") {
  const zh = lang === "zh";
  const unknown = input.components.filter((c) => !componentBySlug(c));
  const states = input.requiredStates.map((s) => skillLabel(s, lang)).join(zh ? "、" : ", ");
  const none = zh ? "无" : "None";
  return [
    {
      check: zh ? "只使用列出的 Molar 组件" : "Only listed Molar components are used",
      pass: input.components.length > 0 && unknown.length === 0,
      note: unknown.length ? (zh ? `未知组件：${unknown.join("、")}` : `Unknown: ${unknown.join(", ")}`) : zh ? `允许 ${input.components.length} 个组件` : `${input.components.length} components allowed`,
    },
    {
      check: zh ? "写清了用户和任务" : "Users and task are stated",
      pass: input.goal.trim().length > 4,
      note: input.goal.trim() || none,
    },
    {
      check: zh ? "覆盖加载中、空、错误和禁用状态" : "Loading, empty, error and disabled states covered",
      pass: ["loading", "empty", "error", "disabled"].every((s) => input.requiredStates.includes(s)),
      note: states || none,
    },
    {
      check: zh ? "要求交付说明" : "Delivery notes requested",
      pass: input.output.includes("Reused components") && input.output.includes("Unverified parts"),
      note: zh ? `要求 ${input.output.length} 项` : `${input.output.length} items requested`,
    },
  ];
}

export const componentOptions = components.map((c) => ({ value: c.slug, label: c.name }));
