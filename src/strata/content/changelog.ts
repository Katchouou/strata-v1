import type { Lang } from "../i18n";

/**
 * Real release history: the Strata UI Skill installer and generation kit (README and
 * manifest.json of strata-ui-skill) and the page-generation Skill
 * (skill/tob-platform-ui/CHANGES.md). Entries without a published date leave `date` empty.
 */

export type ChangeType = "added" | "improved" | "fixed" | "deprecated" | "breaking";
export type Change = { type: ChangeType; text: string; textZh: string; component?: string };
export type Release = {
  /** Shown as the release name, e.g. "v0.1.12" or "Skill v0.38". */
  version: string;
  date?: string;
  title: string;
  titleZh: string;
  changes: Change[];
  migration?: string;
};

export const changeTypeLabel = (t: ChangeType, lang: Lang) =>
  lang === "zh" ? { added: "新增", improved: "改进", fixed: "修复", deprecated: "弃用", breaking: "破坏性变更" }[t] : t;

export const releaseTitle = (r: Release, lang: Lang) => (lang === "zh" ? r.titleZh : r.title);
export const changeText = (c: Change, lang: Lang) => (lang === "zh" ? c.textZh : c.text);

export const releases: Release[] = [
  {
    version: "v0.1.12",
    date: "2026-11-24",
    title: "One command installs the kit for Codex and Claude Code",
    titleZh: "一条命令为 Codex 和 Claude Code 安装",
    changes: [
      {
        type: "added",
        text: "`--target auto` sets up project-level Skill entries for both tools; they share the full package in `.molar/v10/`. Use `--target codex` or `--target claude` for one tool.",
        textZh: "`--target auto` 为两个工具配置项目级 Skill 入口，共用 `.molar/v10/` 里的完整原包；只用一种工具时改用 `--target codex` 或 `--target claude`。",
      },
      {
        type: "improved",
        text: "Installs from GitHub without an npm registry package, doesn’t change project dependencies and doesn’t overwrite an existing Skill with the same name.",
        textZh: "从 GitHub 安装，不依赖同名 npm 注册包，不改项目依赖，也不覆盖已有的同名 Skill。",
      },
    ],
  },
  {
    version: "v0.1.11",
    date: "2026-11-24",
    title: "Table header filters and the team share popover",
    titleZh: "表头筛选和团队分享浮层",
    changes: [
      { type: "added", text: "TableColumn.filterMenu, with header-edge spacing and open feedback.", textZh: "TableColumn.filterMenu，表头边缘间距和展开反馈。", component: "table" },
      { type: "added", text: "ShareDropdown: a 480px team share popover anchored to its trigger, using the Large Dialog shell.", textZh: "ShareDropdown：锚定在触发按钮上的 480px 团队分享浮层，使用 Large Dialog 外壳。", component: "dialog" },
      { type: "improved", text: "Questionnaire width is responsive.", textZh: "问卷宽度自适应。", component: "questionnaire" },
      { type: "improved", text: "Optional imageFit for tool image items.", textZh: "工具图片项新增可选的 imageFit。", component: "tool" },
      { type: "added", text: "Rules for choosing between form dialogs and other form layouts.", textZh: "新增表单弹窗的选型规则。" },
    ],
  },
  {
    version: "Skill v0.38",
    title: "React app boundaries",
    titleZh: "React 正式应用边界",
    changes: [
      { type: "added", text: "Rules for the app root, dependencies, lockfile and public component entry of React / TSX output.", textZh: "增加 React / TSX 生成结果的应用根目录、依赖、锁文件和公开组件入口约束。" },
      { type: "improved", text: "The kit is input context only: the Skill, component snapshot, playground, acceptance files and temporary output are never copied into the final app.", textZh: "明确测试包只是输入上下文，禁止把 Skill、组件快照、playground、验收文件和临时产物复制进最终应用。" },
      { type: "improved", text: "`validate-react-output.mjs` checks project structure, dependencies, entries, deep imports and extra HTML. Page visuals, component states and deep acceptance are unchanged.", textZh: "扩展 `validate-react-output.mjs`，增加项目级结构、依赖、入口、深度导入和额外 HTML 检查；不改变页面视觉、组件状态或深度验收流程。" },
    ],
  },
  {
    version: "Skill v0.37",
    title: "First-use fixes",
    titleZh: "首次使用修复",
    changes: [
      { type: "fixed", text: "The welcome text lives in SKILL.md, shown in full, with sample-page links actually resolved.", textZh: "欢迎语正文直接放入 SKILL.md，要求保持完整内容并实际解析样页链接。" },
      { type: "fixed", text: "Clear handling for greetings only, file-link compatibility and cases where the welcome can’t be shown.", textZh: "增加仅问候、文件链接兼容及不可展示时的明确处理规则。" },
    ],
  },
  {
    version: "Skill v0.36",
    title: "README",
    titleZh: "使用说明",
    changes: [{ type: "added", text: "README covering capabilities, install and use, sample previews, example requests and delivery scope.", textZh: "新增 README，介绍能力、安装与使用、样页预览、需求示例和交付范围。" }],
  },
  {
    version: "Skill v0.35",
    title: "Skill entry clean-up",
    titleZh: "Skill 入口整理",
    changes: [
      { type: "improved", text: "SKILL.md now has a fixed order: scope, first use, workflow, implementation rules, delivery checks and resource index.", textZh: "规范化 SKILL.md 的定位、首次使用、执行流程、实现约束、交付检查与资源索引。" },
      { type: "improved", text: "Duplicate guidance merged; detailed sample-page rules live only in references.", textZh: "合并重复说明，详细样页规则以 references 为单一来源。" },
    ],
  },
  {
    version: "Skill v0.34",
    title: "General-purpose public edition",
    titleZh: "免费公开版通用性整理",
    changes: [
      { type: "improved", text: "Confirmed defaults for visuals, filters, tables, forms, details and overlays stay; business conventions and user requests can override them.", textZh: "保留已确认的默认视觉、筛选、表格、表单、详情与浮层规则；业务约定和用户要求可覆盖默认值。" },
      { type: "improved", text: "Sample fields, enums, row counts, years and flows are separated from real business requirements.", textZh: "区分样页字段、枚举、记录条数、年度 / 版本和示例流程与实际业务要求。" },
      { type: "improved", text: "Figma delivery runs only when needed; editable layers, variables, component reuse and layout checks stay required.", textZh: "Figma 交付按用户需要执行；保留可编辑图层、变量、组件复用与布局验收要求。" },
    ],
  },
];
