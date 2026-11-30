"use client";

/*
 * Small, static-looking thumbnails of the real Molar components for catalog cards and home
 * page tiles. Each renders the library component itself inside a .molar-scope surface; the
 * full interactive demos live on the detail pages (site/molar-demo.tsx).
 */

import { useState, type ReactNode } from "react";
import {
  ActionBar,
  AVPlayer,
  Avatar,
  BellIcon,
  Button,
  Checkbox,
  ToolItem,
  ToolTypeImageIcon,
  ToolTypeTextIcon,
  Field,
  Filter,
  Header,
  IconButton,
  Input,
  InToolHeader,
  Label,
  MoreIcon,
  Navigation,
  NavDataIcon,
  NavMembersIcon,
  NavStatsIcon,
  NodeCard,
  NodeFlow,
  Pagination,
  PlusIcon,
  Questionnaire,
  Radio,
  Search,
  Select,
  SettingsIcon,
  SidePanel,
  Switcher,
  Table,
  Tabs,
  Toast,
  Toggle,
  ToolHeader,
  ToolTypeIcon,
  DatePicker,
  type TableColumn,
} from "@molar/design-system";
import { DialogBox } from "../../../vendor/molar-design/src/components/dialog/Dialog";
import { TooltipCard } from "../../../vendor/molar-design/src/components/tooltip/Tooltip";
import { cn } from "@/lib/utils";
import { FitBox } from "../molar/fit-box";

type Row = { id: string; name: string; status: "active" | "paused"; count: number };
const ROWS: Row[] = [
  { id: "1", name: "Q3 电商商品图像精标", status: "active", count: 12840 },
  { id: "2", name: "街景点云分割", status: "paused", count: 3260 },
  { id: "3", name: "客服语音转写", status: "active", count: 9120 },
];
const COLUMNS: TableColumn<Row>[] = [
  { key: "name", title: "任务名称", dataIndex: "name" },
  { key: "status", title: "状态", render: (r) => <Label type="node-status" status={r.status} /> },
  { key: "count", title: "数据量", type: "number", render: (r) => r.count.toLocaleString("en-US") },
  { key: "actions", title: "操作", type: "actions", width: 56, render: () => <IconButton icon={<MoreIcon />} aria-label="更多" /> },
];

function Stack({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("flex flex-col items-start gap-2", className)}>{children}</div>;
}

function ButtonThumb() {
  return (
    <Stack className="items-center">
      <div className="flex gap-2">
        <Button variant="primary" icon={<PlusIcon />}>
          新建任务
        </Button>
        <Button variant="outline">分配团队</Button>
      </div>
      <div className="flex gap-2">
        <Button variant="secondary" chevron>
          更多操作
        </Button>
        <Button variant="brandText" icon={<PlusIcon />}>
          添加团队
        </Button>
      </div>
    </Stack>
  );
}

function DialogThumb() {
  return (
    <div className="pointer-events-none">
      <DialogBox status="warning" title="确认离开当前页面？" cancelText="留在此页" okText="离开">
        当前页面有未保存的修改，直接离开将丢失这些更改。
      </DialogBox>
    </div>
  );
}

function QuestionnaireThumb() {
  return (
    <div className="w-[240px]">
      <Questionnaire
        name="Questionnaire_1"
        showName={false}
        mode="preview"
        defaultValue={{ clear: "yes" }}
        questions={[{ key: "clear", title: "图像是否清晰？", options: [{ key: "yes", label: "清晰" }, { key: "no", label: "不清晰" }] }]}
      />
    </div>
  );
}

function ToggleThumb() {
  const [on, setOn] = useState(true);
  return (
    <Stack>
      <Toggle label="自动分配" checked={on} onChange={setOn} labelPlacement="after" />
      <Toggle label="允许打回" defaultChecked={false} labelPlacement="after" />
    </Stack>
  );
}

const THUMBS: Record<string, () => ReactNode> = {
  button: ButtonThumb,
  iconbutton: () => (
    <div className="flex gap-3">
      <IconButton icon={<MoreIcon />} aria-label="更多" />
      <IconButton variant="default" icon={<BellIcon />} aria-label="通知" />
      <IconButton variant="default" icon={<SettingsIcon />} aria-label="设置" />
    </div>
  ),
  actionbar: () => <ActionBar count={3} actions={[{ key: "team", label: "分配团队" }, { key: "export", label: "导出" }]} onClose={() => {}} />,
  input: () => (
    <Stack className="w-[220px]">
      <Input placeholder="请输入" />
      <Input status="error" defaultValue="名称 含空格" />
    </Stack>
  ),
  field: () => (
    <div className="w-[240px]">
      <Field label="节点名称" required>
        <Input placeholder="请输入" />
      </Field>
    </div>
  ),
  checkbox: () => (
    <Stack>
      <Checkbox defaultChecked>标注</Checkbox>
      <Checkbox indeterminate>全选</Checkbox>
      <div className="flex gap-4">
        <Radio name="thumb-mode" defaultChecked>
          选项 A
        </Radio>
        <Radio name="thumb-mode">选项 B</Radio>
      </div>
    </Stack>
  ),
  toggle: ToggleThumb,
  switcher: () => <Switcher options={["标注", "修订"]} defaultValue="标注" />,
  dropdown: () => <Select style={{ width: 200 }} placeholder="请选择状态" defaultValue="active" options={[{ value: "active", label: "进行中" }, { value: "paused", label: "已暂停" }]} />,
  datepicker: () => (
    <DatePicker defaultValue={new Date(2026, 10, 24)} />
  ),
  search: () => (
    <div className="w-[220px]">
      <Search placeholder="搜索任务" />
    </div>
  ),
  filter: () => (
    <div className="flex gap-2">
      <Filter label="进行中" />
      <Filter />
    </div>
  ),
  questionnaire: QuestionnaireThumb,
  header: () => (
    <div className="w-[640px]">
      <Header
        items={[
          { key: "workbench", label: "工作台" },
          { key: "tasks", label: "任务中心" },
          { key: "team", label: "团队中心" },
        ]}
        activeKey="tasks"
        extra={
          <>
            <IconButton variant="default" icon={<BellIcon />} aria-label="通知" />
            <Avatar alt="Mira" />
          </>
        }
      />
    </div>
  ),
  navigation: () => (
    <Navigation
      items={[
        { key: "data", icon: <NavDataIcon />, label: "数据条目" },
        { key: "stats", icon: <NavStatsIcon />, label: "任务统计" },
        { key: "members", icon: <NavMembersIcon />, label: "成员配置" },
      ]}
      activeKey="data"
      style={{ height: 150 }}
    />
  ),
  tabs: () => (
    <Tabs
      items={[
        { key: "all", label: "全部" },
        { key: "doing", label: "进行中" },
        { key: "done", label: "已完成" },
      ]}
      defaultActiveKey="all"
    />
  ),
  pagination: () => <Pagination total={320} pageSize={10} defaultCurrent={2} visibleCount={5} showJumper={false} />,
  toast: () => (
    <Stack className="items-center">
      <Toast status="success">保存成功</Toast>
      <Toast status="error">保存失败，请重试</Toast>
    </Stack>
  ),
  tooltip: () => (
    <div className="pointer-events-none">
      <TooltipCard title="自动分配" content="按成员当前任务量，把新任务平均分给团队内的成员。" />
    </div>
  ),
  table: () => (
    <div className="w-[520px]">
      <Table columns={COLUMNS} dataSource={ROWS} rowKey="id" />
    </div>
  ),
  label: () => (
    <Stack>
      <Label type="node-status" status="active" />
      <Label type="current-node" status="review" />
      <div className="flex gap-2">
        <Label type="tool-type" status="point-cloud" />
        <Label type="text-content" status="label">
          帕梅拉
        </Label>
      </div>
    </Stack>
  ),
  avplayer: () => (
    <div className="w-[300px]">
      <AVPlayer name="Audio_1" src="/sites/molar/media/sample-audio.m4a" />
    </div>
  ),
  dialog: DialogThumb,
  sidepanel: () => (
    <div>
      <SidePanel tabs={[{ key: "node", label: "节点配置" }, { key: "team", label: "团队配置" }]} defaultActiveKey="node" style={{ height: 260 }}>
        <Field label="节点名称">
          <Input defaultValue="标注" />
        </Field>
      </SidePanel>
    </div>
  ),
  nodecard: () => (
    <div>
      <NodeFlow>
        <NodeCard compact name="原始数据" />
        <NodeCard type="annotation" name="标注" team="星尘数据" selected />
        <NodeCard type="review" name="专家审核" team="云图标注" />
      </NodeFlow>
    </div>
  ),
  tool: () => (
    <Stack className="items-center">
      <div className="flex gap-2">
        {(["markdown", "image", "audio", "video", "pdf", "text"] as const).map((type) => (
          <ToolTypeIcon key={type} type={type} />
        ))}
      </div>
      <div className="flex w-[220px] flex-col gap-1">
        <ToolItem icon={<ToolTypeTextIcon />} label="文本" selected />
        <ToolItem icon={<ToolTypeImageIcon />} label="图像" />
      </div>
    </Stack>
  ),
  toolheader: () => (
    <div className="w-[760px]">
      <ToolHeader title="问卷设置" tabs={["填充", "瀑布"]} activeTab="填充" />
    </div>
  ),
  intool: () => (
    <div className="w-[900px]">
      <InToolHeader taskTitle="Q3 电商商品图像精标" modes={["标注", "审核"]} mode="审核" />
    </div>
  ),
};

/** Per-thumbnail fit: how far a thumbnail may shrink before it is cropped instead. */
const FIT: Record<string, { min?: number; anchorY?: "top" | "bottom" }> = {
  dialog: { min: 0.62 },
  nodecard: { min: 0.62 },
  avplayer: { anchorY: "bottom" },
  sidepanel: { min: 0.7 },
};

/**
 * A component thumbnail, rendered at its natural size and scaled down to fit its box, so
 * wide components (Header, Table, ToolHeader) never re-wrap. The caller sizes the box.
 * `mode`, `state`, `size` and `variant` are accepted for older call sites and ignored.
 */
export function ComponentPreview({ slug, className, pad, min = 0.8 }: { slug: string; mode?: string; state?: string; size?: string; variant?: string; className?: string; pad?: number; min?: number }) {
  const Thumb = THUMBS[slug];
  if (!Thumb) return null;
  return (
    <div className={cn("molar-scope", className)} style={{ background: "transparent" }}>
      <FitBox pad={pad} min={FIT[slug]?.min ?? min} anchorY={FIT[slug]?.anchorY}>
        <Thumb />
      </FitBox>
    </div>
  );
}
