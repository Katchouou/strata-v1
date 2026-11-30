"use client";

/*
 * One live Molar component with variant and state switches, for the home "live library" and
 * the preview stage on component pages. States use the library's own static classes
 * (.is-hover, .is-pressed, .is-active, .is-focus) the same way its playground demos do, so a
 * state here looks exactly like the real interaction.
 */

import { useState, type Key, type ReactNode } from "react";
import {
  BellIcon,
  Button,
  Checkbox,
  DatePicker,
  DateRangePicker,
  Dropdown,
  Field,
  Filter,
  IconButton,
  Input,
  Label,
  MoreIcon,
  NodeCard,
  Pagination,
  PlusIcon,
  Radio,
  Search,
  Select,
  SettingsIcon,
  Switcher,
  Table,
  Tabs,
  Toast,
  Toggle,
  type ButtonVariant,
  type LabelCurrentNode,
  type LabelNodeStatus,
  type LabelToolType,
  type NodeCardType,
  type TableColumn,
  type ToastStatus,
} from "@molar/design-system";
import { TooltipCard } from "../../../vendor/molar-design/src/components/tooltip/Tooltip";
import { FitBox } from "./fit-box";

type Lang = "en" | "zh";
export type StageOption = { value: string; en: string; zh: string };
export type StageDef = {
  variants?: StageOption[];
  /** States can depend on the variant (Label statuses differ per type). */
  states: StageOption[] | ((variant: string) => StageOption[]);
  render: (variant: string, state: string, lang: Lang) => ReactNode;
};

const o = (value: string, en: string, zh = en): StageOption => ({ value, en, zh });
const tx = (lang: Lang) => (en: string, zh: string) => (lang === "zh" ? zh : en);

const REST = o("rest", "Rest", "默认");
const HOVER = o("hover", "Hover", "悬停");
const PRESSED = o("pressed", "Pressed", "按下");
const ACTIVE = o("active", "Active", "激活");
const TYPING = o("typing", "Typing", "输入中");
const ERROR = o("error", "Error", "错误");
const DISABLED = o("disabled", "Disabled", "禁用");

const stateClass = (state: string) => ({ hover: "is-hover", pressed: "is-pressed", active: "is-active", typing: "is-focus" })[state];

type Row = { id: string; name: string; status: LabelNodeStatus; count: number };
const ROWS: Row[] = [
  { id: "1", name: "Q3 电商商品图像精标", status: "active", count: 12840 },
  { id: "2", name: "街景点云分割", status: "paused", count: 3260 },
  { id: "3", name: "客服语音转写", status: "completed", count: 9120 },
];

const nodeStatuses: LabelNodeStatus[] = ["active", "not-started", "completed", "paused", "ended"];
const currentNodes: LabelCurrentNode[] = ["annotation", "internal-review", "review", "acceptance", "passed"];
const toolTypes: LabelToolType[] = ["image", "text", "audio", "point-cloud"];
const LABEL_TEXT: Record<string, [string, string]> = {
  active: ["In progress", "进行中"],
  "not-started": ["Not started", "未开始"],
  completed: ["Completed", "已完成"],
  paused: ["Paused", "已暂停"],
  ended: ["Ended", "已结束"],
  annotation: ["Annotation", "标注"],
  "internal-review": ["Internal review", "标注内审"],
  review: ["Review", "审核"],
  acceptance: ["Acceptance", "验收"],
  passed: ["Passed", "合格"],
  image: ["Image", "图像"],
  text: ["Text", "文本"],
  audio: ["Audio", "音频"],
  "point-cloud": ["Point cloud", "点云3D"],
  rest: ["Grey text", "普通灰字"],
  label: ["Label", "蓝色标签"],
};

/* Small stateful wrappers so a click in the preview behaves like the real thing. The stage
   remounts them (key) whenever the variant or state switch changes, so they restart from it. */

function FilterStage({ variant, state, lang }: { variant: string; state: string; lang: Lang }) {
  const t = tx(lang);
  const items = [
    { key: "active", label: t("In progress", "进行中") },
    { key: "paused", label: t("Paused", "已暂停") },
    { key: "ended", label: t("Ended", "已结束") },
  ];
  const multi = variant === "multi";
  const [keys, setKeys] = useState<Key[]>(state === "selected" ? (multi ? ["active", "paused"] : ["active"]) : []);
  const first = items.find((i) => i.key === keys[0]);
  return (
    <Dropdown disabled={state === "disabled"} menu={{ mode: multi ? "multiple" : "single", items, selectedKeys: keys, onSelectionChange: setKeys }}>
      <Filter
        type={multi ? "multi" : "default"}
        className={state === "hover" ? "is-hover" : undefined}
        disabled={state === "disabled"}
        label={first?.label}
        count={multi && keys.length ? keys.length : undefined}
        style={{ width: "auto", minWidth: 136, whiteSpace: "nowrap" }}
      />
    </Dropdown>
  );
}

function NodeCardStage({ variant, state, lang }: { variant: string; state: string; lang: Lang }) {
  const t = tx(lang);
  const [selected, setSelected] = useState(state === "selected");
  if (variant === "compact") return <NodeCard compact name={t("Raw data", "原始数据")} />;
  const name = LABEL_TEXT[variant][lang === "zh" ? 1 : 0];
  return (
    <div role="button" tabIndex={0} onClick={() => setSelected((v) => !v)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setSelected((v) => !v)}>
      <NodeCard type={variant as NodeCardType} name={name} team="星尘数据" className={state === "hover" ? "is-hover" : undefined} selected={selected} onDelete={() => undefined} />
    </div>
  );
}

function TableStage({ variant, lang }: { variant: string; lang: Lang }) {
  const t = tx(lang);
  const [sel, setSel] = useState<Key[]>(variant === "selected" ? ["2"] : []);
  const columns: TableColumn<Row>[] = [
    { key: "name", title: t("Task", "任务名称"), dataIndex: "name" },
    { key: "status", title: t("Status", "状态"), render: (r) => <Label type="node-status" status={r.status} /> },
    { key: "count", title: t("Entries", "数据量"), type: "number", sorter: (a, b) => a.count - b.count, render: (r) => r.count.toLocaleString("en-US") },
    { key: "actions", title: t("Actions", "操作"), type: "actions", width: 56, render: () => <IconButton icon={<MoreIcon />} aria-label="more" /> },
  ];
  return (
    <div className="w-[520px]">
      <Table
        columns={columns}
        dataSource={variant === "empty" ? [] : ROWS}
        emptyText={t("No tasks", "暂无任务")}
        rowKey="id"
        selectedRowKeys={sel}
        onRowClick={(r) => setSel((cur) => (cur.includes(r.id) ? cur.filter((k) => k !== r.id) : [r.id]))}
      />
    </div>
  );
}

export const STAGES: Record<string, StageDef> = {
  button: {
    variants: [o("primary", "Primary"), o("secondary", "Secondary"), o("outline", "Outline"), o("ghost", "Transparency"), o("brandText", "Brand text")],
    states: [REST, HOVER, PRESSED, DISABLED],
    render: (variant, state, lang) => (
      <Button variant={variant as ButtonVariant} icon={<PlusIcon />} className={stateClass(state)} disabled={state === "disabled"}>
        {tx(lang)("New task", "新建任务")}
      </Button>
    ),
  },
  iconbutton: {
    variants: [o("subtle", "Subtle"), o("default", "Header")],
    states: [REST, DISABLED],
    render: (variant, state) => (
      <div className="flex gap-4">
        {[MoreIcon, BellIcon, SettingsIcon].map((I, i) => (
          <IconButton key={i} variant={variant as "subtle" | "default"} icon={<I />} aria-label="icon" disabled={state === "disabled"} />
        ))}
      </div>
    ),
  },
  input: {
    variants: [o("outline", "Outline"), o("fill", "Fill")],
    states: [REST, HOVER, ACTIVE, TYPING, ERROR, DISABLED],
    render: (variant, state, lang) => (
      <div className="w-[260px]">
        <Input
          variant={variant as "outline" | "fill"}
          className={stateClass(state)}
          status={state === "error" ? "error" : "default"}
          disabled={state === "disabled"}
          allowClear={state === "typing"}
          placeholder={tx(lang)("Enter", "请输入")}
          defaultValue={state === "typing" || state === "error" ? tx(lang)("Node name 01", "节点 名称") : undefined}
        />
      </div>
    ),
  },
  search: {
    variants: [o("outline", "Outline"), o("fill", "Fill")],
    states: [REST, HOVER, ACTIVE, TYPING, DISABLED],
    render: (variant, state, lang) => (
      <div className="w-[260px]">
        <Search
          variant={variant as "outline" | "fill"}
          className={stateClass(state === "typing" ? "active" : state)}
          disabled={state === "disabled"}
          placeholder={tx(lang)("Search tasks", "搜索任务")}
          defaultValue={state === "typing" ? "数据同步" : undefined}
        />
      </div>
    ),
  },
  filter: {
    variants: [o("default", "Single"), o("multi", "Multiple")],
    states: [REST, HOVER, o("selected", "Selected", "已选"), DISABLED],
    render: (variant, state, lang) => <FilterStage variant={variant} state={state} lang={lang} />,
  },
  checkbox: {
    variants: [o("checkbox", "Checkbox", "多选框"), o("radio", "Radio", "单选框")],
    states: [REST, HOVER, PRESSED, o("checked", "Checked", "已选"), o("indeterminate", "Indeterminate", "半选"), DISABLED],
    render: (variant, state, lang) => {
      const label = tx(lang)("Annotation", "标注");
      const common = { className: stateClass(state), disabled: state === "disabled", defaultChecked: state === "checked" || (variant === "radio" && state === "indeterminate") };
      return variant === "radio" ? <Radio {...common}>{label}</Radio> : <Checkbox {...common} indeterminate={state === "indeterminate"}>{label}</Checkbox>;
    },
  },
  toggle: {
    variants: [o("plain", "Plain"), o("label", "With label", "带标签"), o("bordered", "Bordered", "带边框")],
    states: [o("off", "Off", "关"), o("on", "On", "开"), DISABLED],
    render: (variant, state, lang) => (
      <Toggle
        defaultChecked={state === "on"}
        disabled={state === "disabled"}
        label={variant === "plain" ? undefined : tx(lang)("Preview", "预览")}
        bordered={variant === "bordered"}
      />
    ),
  },
  switcher: {
    variants: [o("two", "Two options", "两项"), o("three", "Three options", "三项")],
    states: [REST, o("disabled-option", "Disabled option", "选项禁用")],
    render: (variant, state, lang) => {
      const t = tx(lang);
      const opts = variant === "two" ? [t("Annotation", "标注"), t("Revision", "修订")] : [t("Day", "日"), t("Week", "周"), t("Month", "月")];
      return <Switcher options={opts.map((label, i) => ({ value: String(i), label, disabled: state === "disabled-option" && i === opts.length - 1 }))} defaultValue="0" />;
    },
  },
  tabs: {
    states: [REST, o("disabled-tab", "Disabled tab", "禁用页签")],
    render: (_v, state, lang) => {
      const t = tx(lang);
      return (
        <Tabs
          items={[
            { key: "all", label: t("All", "全部") },
            { key: "doing", label: t("In progress", "进行中") },
            { key: "done", label: t("Completed", "已完成"), disabled: state === "disabled-tab" },
          ]}
          defaultActiveKey="all"
        />
      );
    },
  },
  dropdown: {
    variants: [o("single", "Single", "单选"), o("multiple", "Multiple", "多选")],
    states: [o("placeholder", "Placeholder", "占位"), o("selected", "Selected", "已选"), DISABLED],
    render: (variant, state, lang) => {
      const t = tx(lang);
      const options = [
        { value: "active", label: t("In progress", "进行中") },
        { value: "paused", label: t("Paused", "已暂停") },
        { value: "ended", label: t("Ended", "已结束") },
      ];
      const common = { style: { width: 240 }, placeholder: t("Select a status", "请选择状态"), options, disabled: state === "disabled" };
      return variant === "multiple" ? (
        <Select {...common} multiple defaultValue={state === "placeholder" ? [] : ["active", "paused"]} />
      ) : (
        <Select {...common} defaultValue={state === "placeholder" ? null : "active"} />
      );
    },
  },
  datepicker: {
    variants: [o("single", "Date", "日期"), o("range", "Range", "区间")],
    states: (variant) => (variant === "range" ? [o("empty", "Empty", "未选"), o("filled", "Filled", "已选"), DISABLED] : [o("empty", "Empty", "未选"), o("filled", "Filled", "已选")]),
    render: (variant, state) => {
      const filled = state !== "empty";
      return variant === "range" ? (
        <DateRangePicker defaultValue={filled ? [new Date(2026, 10, 10), new Date(2026, 10, 16)] : null} disabled={state === "disabled"} style={{ width: 280 }} />
      ) : (
        <DatePicker defaultValue={filled ? new Date(2026, 10, 24) : null} />
      );
    },
  },
  label: {
    variants: [o("node-status", "Node status", "节点状态"), o("current-node", "Current node", "当前节点"), o("tool-type", "Tool type", "工具类型"), o("text-content", "Text", "文本")],
    states: (variant) => {
      const keys = variant === "node-status" ? nodeStatuses : variant === "current-node" ? currentNodes : variant === "tool-type" ? toolTypes : ["rest", "label"];
      return keys.map((k) => o(k, LABEL_TEXT[k][0], LABEL_TEXT[k][1]));
    },
    render: (variant, state, lang) => {
      if (variant === "node-status") return <Label type="node-status" status={state as LabelNodeStatus} />;
      if (variant === "current-node") return <Label type="current-node" status={state as LabelCurrentNode} />;
      if (variant === "tool-type") return <Label type="tool-type" status={state as LabelToolType} />;
      return (
        <Label type="text-content" status={state === "label" ? "label" : "rest"}>
          {state === "label" ? "帕梅拉" : tx(lang)("Grey text", "普通灰字")}
        </Label>
      );
    },
  },
  toast: {
    variants: (["success", "info", "warning", "error", "loading"] as ToastStatus[]).map((s) =>
      o(s, s[0].toUpperCase() + s.slice(1), { success: "成功", info: "信息", warning: "警告", error: "错误", loading: "加载中" }[s]),
    ),
    states: [REST],
    render: (variant, _s, lang) => {
      const t = tx(lang);
      const text = { success: t("Saved", "保存成功"), info: t("Link copied", "链接已复制"), warning: t("3 fields left", "还有 3 项未填写"), error: t("Save failed, try again", "保存失败，请重试"), loading: t("Saving…", "保存中…") }[variant as ToastStatus];
      return <Toast status={variant as ToastStatus}>{text}</Toast>;
    },
  },
  tooltip: {
    variants: [o("title", "With title", "带标题"), o("body", "Body only", "仅正文")],
    states: [REST],
    render: (variant, _s, lang) => {
      const t = tx(lang);
      return (
        <TooltipCard
          title={variant === "title" ? t("Auto assign", "自动分配") : undefined}
          content={t("New tasks are split evenly across team members by their current load.", "按成员当前任务量，把新任务平均分给团队内的成员。")}
        />
      );
    },
  },
  nodecard: {
    variants: [o("annotation", "Annotation", "标注"), o("internal-review", "Internal review", "标注内审"), o("review", "Review", "审核"), o("acceptance", "Acceptance", "验收"), o("compact", "Start / end", "起止节点")],
    states: [REST, HOVER, o("selected", "Selected", "选中")],
    render: (variant, state, lang) => <NodeCardStage variant={variant} state={state} lang={lang} />,
  },
  pagination: {
    variants: [o("default", "Pages", "页码"), o("frames", "Frames", "帧")],
    states: [o("first", "First page", "第一页"), o("middle", "Middle", "中间页"), DISABLED],
    render: (variant, state) =>
      variant === "frames" ? (
        <Pagination type="frames" pageCount={32} defaultCurrent={state === "first" ? 1 : 12} disabled={state === "disabled"} />
      ) : (
        <Pagination total={320} pageSize={10} defaultCurrent={state === "first" ? 1 : 8} disabled={state === "disabled"} />
      ),
  },
  field: {
    variants: [o("vertical", "Vertical", "垂直"), o("horizontal", "Horizontal", "水平"), o("login", "Login", "登录")],
    states: [REST, o("required", "Required", "必填"), ERROR],
    render: (variant, state, lang) => {
      const t = tx(lang);
      return (
        <div className="w-[300px]">
          <Field
            label={variant === "login" ? t("Account", "账号") : t("Node name", "节点名称")}
            type={variant === "login" ? "login" : "regular"}
            layout={variant === "horizontal" ? "horizontal" : "vertical"}
            required={state !== "rest"}
            description={state === "error" ? <span style={{ color: "var(--molar-system-status-error)" }}>{t("Up to 20 characters, no spaces", "最多20字，禁止空格")}</span> : undefined}
          >
            <Input placeholder={t("Enter", "请输入")} status={state === "error" ? "error" : "default"} />
          </Field>
        </div>
      );
    },
  },
  table: {
    variants: [o("plain", "Plain", "基础"), o("selected", "Row selected", "选中行"), o("empty", "Empty", "空状态")],
    states: [REST],
    render: (variant, _s, lang) => <TableStage variant={variant} lang={lang} />,
  },
};

export const statesFor = (def: StageDef, variant: string) => (typeof def.states === "function" ? def.states(variant) : def.states);

/** Molar controls are 12px; on a large showcase card they are enlarged (via FitBox) so they read at a glance. */
const ZOOM: Record<string, number> = {
  button: 1.5, iconbutton: 1.7, input: 1.35, search: 1.35, filter: 1.5, checkbox: 1.7, toggle: 1.7, switcher: 1.5, tabs: 1.5,
  dropdown: 1.3, datepicker: 1.25, label: 1.9, toast: 1.35, tooltip: 1.2, nodecard: 1.45, pagination: 1, field: 1.15, table: 1,
};

/** The Molar surface one stage renders on: the component at its natural size, enlarged up to
 * ZOOM[slug] and never beyond what fits. The caller gives the surface a height. */
export function StageCanvas({ slug, variant, state, lang, className, interactive = false }: { slug: string; variant: string; state: string; lang: Lang; className?: string; interactive?: boolean }) {
  const def = STAGES[slug];
  if (!def) return null;
  return (
    <div className={`molar-scope ${className ?? ""}`}>
      <FitBox max={ZOOM[slug] ?? 1} pad={28}>
        <div key={`${variant}-${state}`} inert={!interactive}>
          {def.render(variant, state, lang)}
        </div>
      </FitBox>
    </div>
  );
}
