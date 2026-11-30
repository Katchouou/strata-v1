"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import {
  AddIcon,
  Button,
  Checkbox,
  Dropdown,
  Field,
  Input,
  NodeCard,
  NodeFlow,
  PlusSmallIcon,
  Search,
  SidePanel,
  SidePanelCheckGroup,
  SidePanelDivider,
  SidePanelTeam,
  SidePanelTitleRow,
  Toaster,
  WorkflowFitIcon,
  ToolMinusIcon,
  ToolPlusIcon,
  toast,
  type MenuProps,
  type NodeCardType,
} from "@molar/design-system";
import type { Lang } from "@/strata/i18n";
import { BackButton, LayoutHeader, TASK_NAME, TaskNavigation } from "./common-layout-shell";
import "./workflow.css";

interface FlowNode {
  key: string;
  type: NodeCardType;
  name: string;
  rejectTo: string[];
  quickPass: string[];
  quickReject: string[];
  teams: string[];
}

const TEAM_POOL = ["MooreData Product Team", "MooreData Data Team", "星河标注一组", "星河标注二组", "质检中心", "外包合作团队"];
const MAX_TEAMS = 60;

const node = (key: string, type: NodeCardType, name: string, extra: Partial<FlowNode> = {}): FlowNode => ({
  key,
  type,
  name,
  rejectTo: [],
  quickPass: [],
  quickReject: [],
  teams: [],
  ...extra,
});

const initialNodes = (t: (en: string, zh: string) => string): FlowNode[] => [
  node("annotation", "annotation", t("Label", "标注"), {
    rejectTo: ["annotation"],
    teams: ["MooreData Product Team", "MooreData Data Team"],
  }),
  node("internal", "internal-review", t("QA", "标注内审")),
  node("review", "review", t("Review", "审核")),
  node("acceptance", "acceptance", t("Accept", "验收")),
];

const ZOOM_MIN = 0.25;
const ZOOM_MAX = 2;
const clampZoom = (z: number) => Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, Math.round(z * 100) / 100));
/** Pointer travel (px) above which a press on the blank canvas counts as a pan, not a click. */
const DRAG_THRESHOLD = 3;

export function WorkflowScreen({ lang }: { lang: Lang }) {
  const t = (en: string, zh: string) => (lang === "zh" ? zh : en);

  const [nodes, setNodes] = useState<FlowNode[]>(() => initialNodes(t));
  // Nullable selection (NodeCardDemo contract): no fallback to nodes[0] after clearing.
  const [selected, setSelected] = useState<string | null>("annotation");
  const [panelTab, setPanelTab] = useState("node");
  const [teamQuery, setTeamQuery] = useState("");

  const [zoom, setZoomValue] = useState(1);
  const [zoomText, setZoomText] = useState("100%");
  // Keeps the editable zoom field in sync with every zoom change.
  const setZoom = (next: number | ((z: number) => number)) =>
    setZoomValue((z) => {
      const v = typeof next === "function" ? next(z) : next;
      setZoomText(`${Math.round(v * 100)}%`);
      return v;
    });
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [panning, setPanning] = useState(false);
  const drag = useRef<{ x: number; y: number; panX: number; panY: number; moved: boolean; id: number } | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const flowRef = useRef<HTMLDivElement>(null);

  const current = nodes.find((n) => n.key === selected) ?? null;
  const update = (key: string, patch: Partial<FlowNode>) =>
    setNodes((prev) => prev.map((n) => (n.key === key ? { ...n, ...patch } : n)));

  // One selection path for mouse and keyboard: other node → switch, same node → deselect.
  const toggleSelect = (key: string) => setSelected((cur) => (cur === key ? null : key));

  const onNodeKeyDown = (key: string) => (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleSelect(key);
    }
  };

  const removeNode = (key: string) => {
    const target = nodes.find((n) => n.key === key);
    setNodes((prev) => prev.filter((n) => n.key !== key).map((n) => ({ ...n, rejectTo: n.rejectTo.filter((k) => k !== key) })));
    setSelected((cur) => (cur === key ? null : cur));
    if (target) toast.success(t(`Removed node ${target.name}`, `已删除节点「${target.name}」`));
  };

  // Blank-canvas press: pan when dragged, clear selection only on a click without movement.
  const onCanvasPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    if ((e.target as HTMLElement).closest("[data-flow-node]")) return;
    drag.current = { x: e.clientX, y: e.clientY, panX: pan.x, panY: pan.y, moved: false, id: e.pointerId };
  };
  const onCanvasPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    if (!d.moved && Math.hypot(dx, dy) > DRAG_THRESHOLD) {
      d.moved = true;
      setPanning(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    if (d.moved) setPan({ x: d.panX + dx, y: d.panY + dy });
  };
  const onCanvasPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    setPanning(false);
    if (!d.moved) setSelected(null);
  };

  const zoomBy = (delta: number) => setZoom((z) => clampZoom(z + delta));
  const fit = () => {
    const canvas = canvasRef.current;
    const flow = flowRef.current;
    if (!canvas || !flow) return;
    const pad = 24;
    const scale = Math.min((canvas.clientHeight - pad * 2) / flow.offsetHeight, (canvas.clientWidth - pad * 2) / flow.offsetWidth, 1);
    setZoom(clampZoom(scale));
    setPan({ x: 0, y: 0 });
  };
  const applyZoomText = () => {
    const value = parseFloat(zoomText.replace("%", ""));
    if (Number.isFinite(value)) setZoom(clampZoom(value / 100));
    else setZoomText(`${Math.round(zoom * 100)}%`);
  };

  const teamLabel = (teams: string[]) =>
    teams.length === 0 ? undefined : t(`${teams.length} team${teams.length > 1 ? "s" : ""}`, `${teams.length} 个团队`);

  const addTeamMenu = (list: string[], onAdd: (name: string) => void): MenuProps => ({
    items: TEAM_POOL.map((name) => ({ key: name, label: name, disabled: list.includes(name) })),
    onItemClick: (key) => onAdd(String(key)),
  });

  const rejectOptions = nodes.filter((n) => n.type !== "acceptance");

  const renderNodeConfig = (n: FlowNode) => (
    <>
      <Field label={t("Node name", "节点名称")}>
        <Input
          value={n.name}
          placeholder={t("Enter", "请输入")}
          onChange={(e) => update(n.key, { name: e.target.value })}
          style={{ height: 90, alignItems: "flex-start" }}
        />
      </Field>
      <SidePanelCheckGroup label={t("Can return to", "可打回至")}>
        {rejectOptions.map((o) => (
          <Checkbox
            key={o.key}
            checked={n.rejectTo.includes(o.key)}
            onChange={(e) =>
              update(n.key, { rejectTo: e.target.checked ? [...n.rejectTo, o.key] : n.rejectTo.filter((k) => k !== o.key) })
            }
          >
            {o.name}
          </Checkbox>
        ))}
      </SidePanelCheckGroup>
      <SidePanelDivider />
      {(
        [
          ["quickPass", t("Quick pass", "快捷通过")],
          ["quickReject", t("Quick return", "快捷打回")],
        ] as const
      ).map(([field, title]) => (
        <div key={field} className="pt-workflow-quick">
          <SidePanelTitleRow
            title={title}
            extra={
              <Dropdown align="end" menu={addTeamMenu(n[field], (name) => update(n.key, { [field]: [...n[field], name] }))}>
                <Button variant="brandText" icon={<AddIcon />} className="pt-workflow-addteam">
                  {t("Add team", "添加团队")}
                </Button>
              </Dropdown>
            }
          />
          {n[field].map((name) => (
            <SidePanelTeam
              key={name}
              name={name}
              removeLabel={t("Remove", "移除")}
              onRemove={() => update(n.key, { [field]: n[field].filter((x) => x !== name) })}
            />
          ))}
        </div>
      ))}
    </>
  );

  const renderTeamConfig = (n: FlowNode) => {
    const q = teamQuery.trim().toLowerCase();
    const shown = n.teams.filter((name) => name.toLowerCase().includes(q));
    return (
      <>
        <SidePanelTitleRow
          title={t(`Teams added (${n.teams.length}/${MAX_TEAMS})`, `已添加团队（${n.teams.length}/${MAX_TEAMS}）`)}
          extra={
            <Dropdown
              align="end"
              disabled={n.teams.length >= MAX_TEAMS}
              menu={addTeamMenu(n.teams, (name) => update(n.key, { teams: [...n.teams, name] }))}
            >
              <Button variant="ghost" size="small" iconOnly icon={<PlusSmallIcon />} aria-label={t("Add team", "添加团队")} />
            </Dropdown>
          }
        />
        <Search
          placeholder={t("Search teams", "搜索团队")}
          value={teamQuery}
          onChange={(e) => setTeamQuery(e.target.value)}
          style={{ width: "100%" }}
        />
        {shown.map((name) => (
          <SidePanelTeam
            key={name}
            name={name}
            removeLabel={t("Remove", "移除")}
            onRemove={() => update(n.key, { teams: n.teams.filter((x) => x !== name) })}
          />
        ))}
        {shown.length === 0 && (
          <span className="pt-workflow-empty">{n.teams.length ? t("No matching teams", "无匹配团队") : t("No teams yet", "暂无团队")}</span>
        )}
      </>
    );
  };

  return (
    <div className="pt-workflow-page">
      <LayoutHeader lang={lang} />
      <div className="pt-workflow-body">
        <TaskNavigation lang={lang} active="workflow" />
        <main className="pt-workflow-main">
          <div className="pt-workflow-back">
            <BackButton lang={lang} className="pt-workflow-backbtn" />
            <span className="pt-workflow-title">{TASK_NAME}</span>
          </div>
          <div className="pt-workflow-spacer" />
          <div
            ref={canvasRef}
            className={`pt-workflow-canvas${panning ? " is-panning" : ""}`}
            onPointerDown={onCanvasPointerDown}
            onPointerMove={onCanvasPointerMove}
            onPointerUp={onCanvasPointerUp}
            onPointerCancel={() => {
              drag.current = null;
              setPanning(false);
            }}
          >
            <div
              ref={flowRef}
              className="pt-workflow-flow"
              style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}
            >
              <NodeFlow>
                <NodeCard compact name={t("Raw data", "原始数据")} data-flow-node="start" />
                {nodes.map((n) => (
                  <NodeCard
                    key={n.key}
                    type={n.type}
                    name={n.name || t("Untitled", "未命名")}
                    team={teamLabel(n.teams) ?? t("No team", "暂无团队")}
                    selected={selected === n.key}
                    data-flow-node={n.key}
                    role="button"
                    tabIndex={0}
                    aria-pressed={selected === n.key}
                    deleteLabel={t("Delete node", "删除节点")}
                    onDelete={() => removeNode(n.key)}
                    onClick={() => toggleSelect(n.key)}
                    onKeyDown={onNodeKeyDown(n.key)}
                  />
                ))}
                <NodeCard compact name={t("Qualified data", "合格数据")} data-flow-node="end" />
              </NodeFlow>
            </div>
          </div>
          <div className="pt-workflow-bar">
            <div className="pt-workflow-zoom">
              <Button variant="brandText" size="small" iconOnly icon={<WorkflowFitIcon />} aria-label={t("Fit to view", "适应画布")} onClick={fit} />
              <Button
                variant="ghost"
                size="small"
                iconOnly
                icon={<ToolMinusIcon />}
                aria-label={t("Zoom out", "缩小")}
                disabled={zoom <= ZOOM_MIN}
                onClick={() => zoomBy(-0.1)}
              />
              <Input
                size="small"
                variant="fill"
                aria-label={t("Zoom", "缩放比例")}
                value={zoomText}
                onChange={(e) => setZoomText(e.target.value)}
                onBlur={applyZoomText}
                onKeyDown={(e) => e.key === "Enter" && applyZoomText()}
                style={{ width: 55, minWidth: 55, paddingLeft: 8, paddingRight: 8 }}
              />
              <Button
                variant="ghost"
                size="small"
                iconOnly
                icon={<ToolPlusIcon />}
                aria-label={t("Zoom in", "放大")}
                disabled={zoom >= ZOOM_MAX}
                onClick={() => zoomBy(0.1)}
              />
            </div>
          </div>
          {current && (
            <SidePanel
              className="pt-workflow-panel"
              tabs={[
                { key: "node", label: t("Node", "节点配置") },
                { key: "team", label: t("Teams", "团队配置") },
              ]}
              activeKey={panelTab}
              onChange={setPanelTab}
              footer={
                panelTab === "team" ? (
                  <Button
                    variant="secondary"
                    disabled={current.teams.length === 0}
                    onClick={() => {
                      update(current.key, { teams: [] });
                      toast.success(t("All teams removed", "已删除全部团队"));
                    }}
                  >
                    <span className="pt-workflow-danger">{t("Remove all", "全部删除")}</span>
                  </Button>
                ) : undefined
              }
            >
              {panelTab === "node" ? renderNodeConfig(current) : renderTeamConfig(current)}
            </SidePanel>
          )}
        </main>
      </div>
      <Toaster />
    </div>
  );
}
