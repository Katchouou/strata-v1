"use client";

import { useMemo, useState, type Key } from "react";
import {
  AddIcon,
  BellIcon,
  Button,
  DateRangePicker,
  Dropdown,
  Filter,
  FilterGroup,
  FunnelIcon,
  IconButton,
  Label,
  Pagination,
  Search,
  Table,
  Toaster,
  toast,
  type LabelCurrentNode,
  type LabelNodeStatus,
  type LabelToolType,
  type SortOrder,
  type TableColumn,
  type TableSort,
} from "@molar/design-system";
import type { Lang } from "@/strata/i18n";
import { BackButton, LayoutHeader, TASK_NAME, TaskNavigation } from "./common-layout-shell";
import "./data-entries.css";

interface Task {
  id: string;
  name: string;
  creator: string;
  status: LabelNodeStatus;
  node: LabelCurrentNode;
  tool: LabelToolType;
  created: Date;
}

const PAGE_SIZE = 15;

const CREATORS = ["林晓", "周舟", "陈默", "王一凡", "李想"];
const OTHER_STATUSES: LabelNodeStatus[] = ["paused", "completed", "not-started", "ended"];
const NODES: LabelCurrentNode[] = ["acceptance", "acceptance", "annotation", "review", "internal-review"];
const TOOLS: LabelToolType[] = ["point-cloud", "point-cloud", "image", "text", "audio"];

const INITIAL: Task[] = Array.from({ length: 112 }, (_, i) => ({
  id: `E${String(100001 + i)}`,
  name: `SKU-${String(880100 + i * 7)}_main.jpg`,
  creator: CREATORS[i % CREATORS.length],
  status: i % 5 === 4 ? OTHER_STATUSES[Math.floor(i / 5) % 4] : "active",
  node: NODES[(i * 3) % NODES.length],
  tool: TOOLS[(i * 7) % TOOLS.length],
  created: new Date(2026, 9, 1 + (i % 45)),
}));

const NODE_ORDER: LabelCurrentNode[] = ["annotation", "internal-review", "review", "acceptance", "passed"];

/** Share (Heroicons Outline "share", 24 viewBox). The library has no share icon; see icon-policy.md step 3. */
function ShareIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z"
      />
    </svg>
  );
}

export function DataEntriesScreen({ lang }: { lang: Lang }) {
  const t = (en: string, zh: string) => (lang === "zh" ? zh : en);

  const STATUS_TEXT: Record<LabelNodeStatus, string> = {
    active: t("In progress", "进行中"),
    "not-started": t("Not started", "未开始"),
    completed: t("Completed", "已完成"),
    paused: t("Paused", "已暂停"),
    ended: t("Ended", "已结束"),
  };
  const NODE_TEXT: Record<LabelCurrentNode, string> = {
    annotation: t("Annotation", "标注"),
    "internal-review": t("Internal review", "标注内审"),
    review: t("Review", "审核"),
    acceptance: t("Acceptance", "验收"),
    passed: t("Passed", "合格"),
  };
  const TOOL_TEXT: Record<LabelToolType, string> = {
    image: t("Image", "图像"),
    text: t("Text", "文本"),
    audio: t("Audio", "音频"),
    "point-cloud": t("Point cloud 3D", "点云3D"),
  };

  const [tasks, setTasks] = useState<Task[]>(INITIAL);
  const [status, setStatus] = useState<LabelNodeStatus | null>("active");
  const [range, setRange] = useState<[Date, Date] | null>(null);
  const [query, setQuery] = useState("");
  const [nodeFilter, setNodeFilter] = useState<string[]>([]);
  const [toolFilter, setToolFilter] = useState<string[]>([]);
  const [sort, setSort] = useState<TableSort | null>(null);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Key[]>([]);
  const [watched, setWatched] = useState<string[]>([]);

  const resetPage = () => setPage(1);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = tasks.filter((task) => {
      if (status && task.status !== status) return false;
      if (nodeFilter.length && !nodeFilter.includes(task.node)) return false;
      if (toolFilter.length && !toolFilter.includes(task.tool)) return false;
      if (range) {
        const end = new Date(range[1]);
        end.setHours(23, 59, 59, 999);
        if (task.created < range[0] || task.created > end) return false;
      }
      if (q && !`${task.id} ${task.name} ${task.creator}`.toLowerCase().includes(q)) return false;
      return true;
    });
    if (!sort) return list;
    const cmp: Record<string, (a: Task, b: Task) => number> = {
      name: (a, b) => a.name.localeCompare(b.name, "zh"),
      node: (a, b) => NODE_ORDER.indexOf(a.node) - NODE_ORDER.indexOf(b.node),
    };
    const fn = cmp[sort.key];
    if (!fn) return list;
    const sorted = [...list].sort(fn);
    return sort.order === "desc" ? sorted.reverse() : sorted;
  }, [tasks, status, nodeFilter, toolFilter, range, query, sort]);

  const pageCount = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const pageRows = rows.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  const addTask = () => {
    const n = tasks.length + 1;
    const task: Task = {
      id: `E${100000 + n}`,
      name: `SKU-NEW-${String(n).padStart(4, "0")}.jpg`,
      creator: "林晓",
      status: "not-started",
      node: "annotation",
      tool: "image",
      created: new Date(),
    };
    setTasks((prev) => [task, ...prev]);
    setStatus(null);
    setSort(null);
    setPage(1);
    setSelected([task.id]);
    toast.success(t(`Created ${task.id}`, `已新建 ${task.id}`));
  };

  const copyLink = () => {
    const done = () => toast.success(t("Link copied", "已复制链接"));
    navigator.clipboard?.writeText(window.location.href).then(done, () => toast.error(t("Copy failed", "复制失败")));
  };

  const toggleWatch = (task: Task) => {
    const on = !watched.includes(task.id);
    setWatched((prev) => (on ? [...prev, task.id] : prev.filter((id) => id !== task.id)));
    toast.info(on ? t(`Reminders on for ${task.name}`, `已开启「${task.name}」提醒`) : t(`Reminders off for ${task.name}`, `已关闭「${task.name}」提醒`));
  };

  const statusOptions = (Object.keys(STATUS_TEXT) as LabelNodeStatus[]).map((key) => ({ key, label: STATUS_TEXT[key] }));

  const columns: TableColumn<Task>[] = [
    { key: "name", title: t("Entry", "条目名称"), dataIndex: "name", sorter: true, width: "20%" },
    {
      key: "status",
      width: "20%",
      title: t("Status", "条目状态"),
      filterMenu: {
        mode: "single",
        items: [{ key: "all", label: t("All", "全部") }, ...statusOptions],
        selectedKeys: [status ?? "all"],
        onSelectionChange: ([key]) => {
          setStatus(key === "all" || key == null ? null : (key as LabelNodeStatus));
          resetPage();
        },
      },
      render: (r) => <Label type="node-status" status={r.status}>{STATUS_TEXT[r.status]}</Label>,
    },
    {
      key: "node",
      width: "20%",
      title: t("Current node", "当前节点"),
      sorter: true,
      filterMenu: {
        mode: "multiple",
        items: NODE_ORDER.slice(0, 4).map((key) => ({ key, label: NODE_TEXT[key] })),
        selectedKeys: nodeFilter,
        onSelectionChange: (keys) => {
          setNodeFilter(keys.map(String));
          resetPage();
        },
      },
      render: (r) => <Label type="current-node" status={r.node}>{NODE_TEXT[r.node]}</Label>,
    },
    {
      key: "tool",
      width: "20%",
      title: t("Tool type", "工具类型"),
      filterMenu: {
        mode: "multiple",
        items: (Object.keys(TOOL_TEXT) as LabelToolType[]).map((key) => ({ key, label: TOOL_TEXT[key] })),
        selectedKeys: toolFilter,
        onSelectionChange: (keys) => {
          setToolFilter(keys.map(String));
          resetPage();
        },
      },
      render: (r) => <Label type="tool-type" status={r.tool}>{TOOL_TEXT[r.tool]}</Label>,
    },
    {
      key: "actions",
      width: "20%",
      title: t("Actions", "操作"),
      type: "actions",
      render: (r) => (
        <IconButton
          icon={<BellIcon />}
          aria-label={t("Reminders", "提醒")}
          aria-pressed={watched.includes(r.id)}
          style={watched.includes(r.id) ? { color: "var(--system-brand-foreground-focus-select)" } : undefined}
          onClick={(e) => {
            e.stopPropagation();
            toggleWatch(r);
          }}
        />
      ),
    },
  ];

  const filtered = [status ? "status" : "", nodeFilter.length ? "node" : "", toolFilter.length ? "tool" : ""].filter(Boolean);

  return (
    <div className="pt-data-entries-page">
      <LayoutHeader lang={lang} />
      <div className="pt-data-entries-body">
        <TaskNavigation lang={lang} active="data" />
        <main className="pt-data-entries-main">
        <div className="pt-data-entries-back">
          <BackButton lang={lang} className="pt-data-entries-backbtn" />
          <span className="pt-data-entries-title">{TASK_NAME}</span>
          <IconButton
            className="pt-data-entries-share"
            icon={<ShareIcon />}
            aria-label={t("Copy link", "复制链接")}
            onClick={copyLink}
          />
        </div>
        <div className="pt-data-entries-toolbar">
          <FilterGroup className="pt-data-entries-filters">
            <Dropdown
              menu={{
                mode: "single",
                items: [{ key: "all", label: t("All statuses", "全部状态") }, ...statusOptions],
                selectedKeys: [status ?? "all"],
                onItemClick: (key) => {
                  setStatus(key === "all" ? null : (key as LabelNodeStatus));
                  resetPage();
                },
              }}
            >
              <Filter
                icon={<FunnelIcon />}
                label={status ? STATUS_TEXT[status] : t("Status", "条目状态")}
                style={{ width: 136 }}
              />
            </Dropdown>
            <DateRangePicker
              value={range}
              placeholder={t("Select dates", "选择日期")}
              onChange={(value) => {
                setRange(value);
                resetPage();
              }}
            />
            <Search
              value={query}
              placeholder={t("Find entry number", "查找条目号")}
              onChange={(e) => {
                setQuery(e.target.value);
                resetPage();
              }}
            />
          </FilterGroup>
          <div className="pt-data-entries-actions">
            <Button variant="secondary" icon={<AddIcon />} onClick={addTask}>
              {t("New task", "新建任务")}
            </Button>
            <Button variant="primary" icon={<AddIcon />} onClick={addTask}>
              {t("New task", "新建任务")}
            </Button>
          </div>
        </div>
        <div className={pageRows.length === 0 ? "pt-data-entries-table pt-data-entries-table--empty" : "pt-data-entries-table"}>
          <Table
            columns={columns}
            dataSource={pageRows}
            emptyText={t("No data entries", "暂无数据条目")}
            rowKey="id"
            sort={sort}
            onSortChange={(key: string, order: SortOrder) => setSort(order ? { key, order } : null)}
            filteredKeys={filtered}
            selectedRowKeys={selected}
            onRowClick={(r) => setSelected((prev) => (prev.includes(r.id) ? prev.filter((k) => k !== r.id) : [...prev, r.id]))}
          />
        </div>
        <div className="pt-data-entries-footer">
          <span className="pt-data-entries-total">
            {t(`${rows.length} items`, `共 ${rows.length} 条`)}
            {selected.length > 0 && t(` · ${selected.length} selected`, ` · 已选 ${selected.length} 条`)}
          </span>
          <Pagination total={rows.length} pageSize={PAGE_SIZE} current={current} onChange={setPage} />
        </div>
        </main>
      </div>
      <Toaster />
    </div>
  );
}
