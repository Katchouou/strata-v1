"use client";

import { useRef, useState, type Key } from "react";
import {
  ArrowDownIcon,
  Button,
  DefaultToolbar,
  Dialog,
  Dropdown,
  Field,
  Input,
  PlusSmallIcon,
  Select,
  SidePanel,
  SidePanelAdd,
  SidePanelDivider,
  SidePanelExpand,
  SidePanelExpandItem,
  SidePanelOption,
  SidePanelToggle,
  Toaster,
  ToolCanvas,
  ToolHeader,
  toast,
  type ToolCanvasApi,
  type ToolCanvasColumn,
  type ToolCanvasItem,
  type ToolCanvasShortcut,
  type ToolType,
} from "@molar/design-system";
import type { Lang } from "@/strata/i18n";
import "./tool-config.css";

/**
 * Tool configuration editor. Composed the way the Skill composes it, from the library's
 * playground/demos/ToolDemo.tsx (EditPage: ToolHeader + ToolCanvas + config SidePanel) with tool/index.md's DefaultToolbar,
 * nothing selected by default so 容器 shows its brand Rest state,
 * and SidePanelDemo.tsx (工具配置 body: 名称, 必填, question Expand groups, 新增问题). Starts on
 * the empty canvas. The library ships these components in Chinese only, so `lang` is unused.
 */
const TYPE_OPTIONS: Array<{ value: ToolType; label: string }> = [
  { value: "text", label: "文本" },
  { value: "image", label: "图像" },
  { value: "audio", label: "音频" },
  { value: "video", label: "视频" },
  { value: "markdown", label: "Markdown" },
  { value: "pdf", label: "PDF" },
];
const TOOL_KEYS = ["text", "image", "audio", "video", "markdown", "pdf"];
const SHORTCUT_TIP: Record<ToolCanvasShortcut, (what: string) => ["success" | "warning", string]> = {
  copy: (w) => ["success", `已复制${w}`],
  paste: (w) => ["success", `已粘贴${w}`],
  "paste-empty": () => ["warning", "请先复制容器或组件"],
  "paste-no-target": () => ["warning", "请选择粘贴目标"],
  "paste-full": () => ["warning", "容器空间不足，无法粘贴组件"],
};
const LAYOUT_TIP = {
  fill: "已切换为填充模式：组件撑满容器、按比例分配高度，一屏内全部可见",
  waterfall: "已切换为瀑布模式：组件按内容高度自上而下堆叠，超出时容器内滚动",
};

function findItem(layout: ToolCanvasColumn[], key: string | null) {
  for (const col of layout) for (const ctn of col.containers) for (const it of ctn.items) if (it.key === key) return it;
  return undefined;
}
function findBox(layout: ToolCanvasColumn[], key: string | null) {
  for (const col of layout) for (const ctn of col.containers) if (ctn.key === key) return ctn;
  return undefined;
}
function updateItem(layout: ToolCanvasColumn[], key: string, patch: Partial<ToolCanvasItem>) {
  return layout.map((col) => ({
    ...col,
    containers: col.containers.map((ctn) => ({ ...ctn, items: ctn.items.map((it) => (it.key === key ? { ...it, ...patch } : it)) })),
  }));
}

// 添加子问题 nests a question under its parent; numbering follows the tree (Q1, Q1.1, Q2 …).
type Question = { id: number; children: Question[] };
let questionId = 1;
const newQuestion = (): Question => ({ id: ++questionId, children: [] });
const numbered = (qs: Question[], prefix = ""): { q: Question; no: string }[] =>
  qs.flatMap((q, i) => {
    const no = prefix ? `${prefix}.${i + 1}` : `${i + 1}`;
    return [{ q, no }, ...numbered(q.children, no)];
  });
const removeQuestion = (qs: Question[], id: number): Question[] =>
  qs.filter((q) => q.id !== id).map((q) => ({ ...q, children: removeQuestion(q.children, id) }));
const addSubQuestion = (qs: Question[], id: number): Question[] =>
  qs.map((q) => (q.id === id ? { ...q, children: [...q.children, newQuestion()] } : { ...q, children: addSubQuestion(q.children, id) }));

const QUESTION_TYPES = ["单选", "多选", "填空"];
function QuestionType() {
  const [type, setType] = useState(QUESTION_TYPES[0]);
  return (
    <Dropdown matchWidth menu={{ items: QUESTION_TYPES.map((t) => ({ key: t, label: t })), onItemClick: (key) => setType(String(key)) }}>
      <Input
        variant="fill"
        readOnly
        value={type}
        suffix={<ArrowDownIcon />}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), e.currentTarget.click())}
      />
    </Dropdown>
  );
}

function QuestionnaireSettings() {
  const [questions, setQuestions] = useState<Question[]>([{ id: 1, children: [] }]);
  return (
    <>
      <Field label="名称">
        <Input placeholder="请输入" />
      </Field>
      <SidePanelDivider />
      <Field label="名称">
        <Input placeholder="请输入" suffix={<ArrowDownIcon />} />
      </Field>
      <SidePanelToggle label="必填" defaultChecked />
      {numbered(questions).map(({ q, no }) => (
        <SidePanelExpand key={q.id} title={`Q${no} 未命名问题`} onDelete={() => setQuestions(removeQuestion(questions, q.id))}>
          <SidePanelExpandItem label="问题">
            <Input variant="fill" placeholder="请输入" />
          </SidePanelExpandItem>
          <SidePanelExpandItem label="问题类型">
            <QuestionType />
          </SidePanelExpandItem>
          <SidePanelExpandItem label="选项" extra={<Button variant="ghost" size="medium" icon={<PlusSmallIcon />}>新增选项</Button>}>
            <SidePanelOption name="选项1" onRemove={() => toast.info("删除选项1")} onAddChild={() => setQuestions(addSubQuestion(questions, q.id))}>
              <Input variant="fill" placeholder="请输入" />
            </SidePanelOption>
          </SidePanelExpandItem>
        </SidePanelExpand>
      ))}
      <SidePanelAdd onAdd={() => setQuestions([...questions, newQuestion()])} />
    </>
  );
}

export function ToolConfigScreen(_props: { lang: Lang }) {
  const [active, setActive] = useState<Key | null>(null);
  const [layout, setLayout] = useState<ToolCanvasColumn[]>([]);
  const [sel, setSel] = useState<string | null>(null);
  const [preview, setPreview] = useState(false);
  const [layoutMode, setLayoutMode] = useState<"fill" | "waterfall">("fill");
  const [scale, setScale] = useState(1);
  const [fit, setFit] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);
  const canvas = useRef<ToolCanvasApi>(null);
  const item = findItem(layout, sel);
  const box = findBox(layout, sel);
  const empty = layout.length === 0;
  const set = (patch: Partial<ToolCanvasItem>) => item && setLayout(updateItem(layout, item.key, patch));
  const showName = <SidePanelToggle label="展示标题" checked={item?.showName ?? true} onChange={(v) => set({ showName: v })} />;

  const switchMode = (label: string) => {
    const next = label === "瀑布" ? "waterfall" : "fill";
    if (next === layoutMode) return;
    setLayoutMode(next);
    if (next === "fill") setFit(false);
    toast.info(LAYOUT_TIP[next]);
  };
  const onToolbar = (key: Key) => {
    setActive(key);
    // 快捷添加: with a container selected, clicking a component appends it to that container.
    const k = String(key);
    if (!box || !TOOL_KEYS.includes(k)) return;
    if (!canvas.current?.add(k as ToolType, box.key)) toast.warning("容器空间不足，无法继续添加组件");
  };

  return (
    <div className="pt-tool-config">
      <ToolHeader
        title="任务配置"
        tabs={["填充", "瀑布"]}
        activeTab={layoutMode === "fill" ? "填充" : "瀑布"}
        onTabChange={switchMode}
        heightScale={layoutMode === "waterfall" ? scale : undefined}
        onHeightScaleChange={(v) => {
          setScale(v);
          if (v <= 1) setFit(false);
        }}
        fit={fit}
        onFitChange={setFit}
        preview={preview}
        onPreviewChange={setPreview}
        previewDisabled={empty}
        disabledActions={empty ? ["delete"] : undefined}
        onAction={(k) => k === "delete" && setConfirmClear(true)}
      />
      <div className="pt-tool-config__body">
        {!preview && <DefaultToolbar activeKey={active} onChange={onToolbar} />}
        <ToolCanvas
          apiRef={canvas}
          mode={preview && !empty ? "preview" : "edit"}
          layoutMode={layoutMode}
          heightScale={layoutMode === "waterfall" ? scale : 1}
          fit={fit}
          value={layout}
          onChange={setLayout}
          selectedKey={sel}
          onSelect={setSel}
          onShortcut={(action, what) => {
            const [kind, text] = SHORTCUT_TIP[action](what === "container" ? "容器" : "组件");
            toast[kind](text);
          }}
        />
        <SidePanel kind="config" title={preview ? "浏览设置" : "组件设置"} className="pt-tool-config__panel">
          {item ? (
            preview ? (
              showName
            ) : (
              <>
                <Field label="名称">
                  <Input variant="fill" value={item.name} onChange={(e) => set({ name: e.target.value })} />
                </Field>
                <Field label="类型">
                  <Select options={TYPE_OPTIONS} value={item.type} onChange={(v) => set({ type: v as ToolType })} />
                </Field>
                {showName}
              </>
            )
          ) : box && !preview ? (
            <span className="pt-tool-config__hint">已选中 {box.name}：点击左侧组件，按顺序添加到这个容器</span>
          ) : (
            <QuestionnaireSettings />
          )}
        </SidePanel>
      </div>
      <Dialog
        open={confirmClear}
        status="warning"
        title="清空画布"
        onClose={() => setConfirmClear(false)}
        okText="清空"
        onOk={() => {
          setLayout([]);
          setSel(null);
          setPreview(false);
          setConfirmClear(false);
        }}
      >
        画布上的所有容器和组件都会被删除，确定清空吗？
      </Dialog>
      <Toaster />
    </div>
  );
}
