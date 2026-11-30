import type { Lang } from "../i18n";
import type { Category, Purpose } from "./components";

/** Display labels for keys that stay English in data and URLs (?category=Forms works in both languages). */
const zhCategory: Record<Category, string> = {
  Actions: "操作",
  Forms: "表单",
  Navigation: "导航",
  Feedback: "反馈",
  "Data Display": "数据展示",
  Overlay: "浮层",
  Workflow: "工作流",
};
const enCategory: Record<Category, string> = { ...Object.fromEntries(Object.keys(zhCategory).map((k) => [k, k])), Workflow: "Workflow" } as Record<Category, string>;

export const categoryLabel = (c: Category, lang: Lang) => (lang === "zh" ? zhCategory[c] : enCategory[c]);

const zhPurpose: Record<Purpose, string> = {
  "Take action": "执行操作",
  "Enter data": "录入数据",
  Navigate: "导航跳转",
  "Give feedback": "提供反馈",
  "Show data": "展示数据",
  "Structure content": "组织内容",
};
export const purposeLabel = (p: Purpose, lang: Lang) => (lang === "zh" ? zhPurpose[p] : p);
