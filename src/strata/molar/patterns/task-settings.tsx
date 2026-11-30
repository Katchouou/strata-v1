"use client";

import { useState, type ReactNode } from "react";
import {
  Button,
  Dialog,
  Field,
  Input,
  Label,
  Select,
  Switcher,
  Toaster,
  Toggle,
  UsersGroupIcon,
  toast,
  type LabelNodeStatus,
} from "@molar/design-system";
import type { Lang } from "@/strata/i18n";
import { BackButton, LayoutHeader, TASK_NAME, TaskNavigation } from "./common-layout-shell";
import "./task-settings.css";

interface Settings {
  name: string;
  project: string;
  taskId: string;
  labelGroup: string;
  multiLabel: boolean;
  tool: string;
  autosave: boolean;
}

const INITIAL: Settings = {
  name: "",
  project: "电商视觉标注",
  taskId: "T24001",
  labelGroup: "",
  multiLabel: false,
  tool: "image",
  autosave: true,
};

/** Section marker: ring with a centre dot (page supplement; the library has a plain ring only). */
function SectionIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden>
      <circle cx="8" cy="8" r="5.9" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="8" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

/** Organisation (Heroicons Outline "building-office"; no library equivalent, see icon-policy.md step 3). */
function BuildingIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
      />
    </svg>
  );
}

function Section({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <section className="pt-task-settings-section">
      <h3 className="pt-task-settings-section-title">
        <span className="pt-task-settings-section-icon">
          <SectionIcon />
        </span>
        {title}
      </h3>
      {children}
    </section>
  );
}

export function TaskSettingsScreen({ lang }: { lang: Lang }) {
  const t = (en: string, zh: string) => (lang === "zh" ? zh : en);

  const [tab, setTab] = useState("basic");
  const [saved, setSaved] = useState<Settings>(INITIAL);
  const [draft, setDraft] = useState<Settings>(INITIAL);
  const [taskStatus, setTaskStatus] = useState<LabelNodeStatus>("active");
  const [confirmDelete, setConfirmDelete] = useState(false);

  const set = <K extends keyof Settings>(key: K, value: Settings[K]) => setDraft((prev) => ({ ...prev, [key]: value }));
  const dirty = JSON.stringify(saved) !== JSON.stringify(draft);

  const STATUS_TEXT: Record<LabelNodeStatus, string> = {
    active: t("In progress", "进行中"),
    "not-started": t("Not started", "未开始"),
    completed: t("Completed", "已完成"),
    paused: t("Paused", "已暂停"),
    ended: t("Ended", "已结束"),
  };

  const save = () => {
    setSaved(draft);
    toast.success(t("Settings saved", "设置已保存"));
  };
  const cancel = () => {
    setDraft(saved);
    if (dirty) toast.info(t("Changes discarded", "已撤销未保存的修改"));
  };

  const togglePause = () => {
    const next = taskStatus === "paused" ? "active" : "paused";
    setTaskStatus(next);
    toast.success(next === "paused" ? t("Task paused", "任务已暂停") : t("Task resumed", "任务已恢复"));
  };
  const endTask = () => {
    setTaskStatus("ended");
    toast.success(t("Task ended", "任务已结束"));
  };

  const ended = taskStatus === "ended";

  const STATS = [
    { label: t("Members", "团队成员"), value: 32 },
    { label: t("Annotators", "标注员"), value: 24 },
    { label: t("Reviewers", "审核员"), value: 8 },
  ];

  return (
    <div className="pt-task-settings-page">
      <LayoutHeader lang={lang} />
      <div className="pt-task-settings-body">
        <TaskNavigation lang={lang} active="settings" />
        <main className="pt-task-settings-main">
          <div className="pt-task-settings-back">
            <BackButton lang={lang} className="pt-task-settings-backbtn" />
            <span className="pt-task-settings-title">{TASK_NAME}</span>
          </div>
          <div className="pt-task-settings-switch">
            <Switcher
              options={[
                { value: "basic", label: t("Basics", "基础设置") },
                { value: "labels", label: t("Labels", "标签配置") },
                { value: "tools", label: t("Tools", "工具配置") },
              ]}
              value={tab}
              onChange={setTab}
            />
          </div>
          <div className="pt-task-settings-scroll">
            <div className="pt-task-settings-column">
              {tab === "basic" && (
                <>
                  <Section title={t("Basics", "基础设置")}>
                    <div className="pt-task-settings-card">
                      <Field label={t("Task name", "任务名称")} description={t("Up to 50 characters", "最多 50 个字符")}>
                        <Input
                          placeholder={t("Enter", "请输入")}
                          value={draft.name}
                          maxLength={50}
                          onChange={(e) => set("name", e.target.value)}
                        />
                      </Field>
                      <Field label={t("Project", "所属项目")}>
                        <Input placeholder={t("Enter", "请输入")} value={draft.project} onChange={(e) => set("project", e.target.value)} />
                      </Field>
                      <Field label={t("Task ID", "任务 ID")}>
                        <Input placeholder={t("Enter", "请输入")} value={draft.taskId} disabled />
                      </Field>
                    </div>
                    <div className="pt-task-settings-card">
                      <div className="pt-task-settings-status">
                        <span className="pt-task-settings-status-label">{t("Current task status", "当前任务状态")}</span>
                        <div className="pt-task-settings-status-row">
                          <Label type="node-status" status={taskStatus} className="pt-task-settings-status-value">
                            {STATUS_TEXT[taskStatus]}
                          </Label>
                          <div className="pt-task-settings-status-actions">
                            <Button variant="ghost" size="medium" disabled={ended} onClick={togglePause}>
                              {taskStatus === "paused" ? t("Resume task", "恢复任务") : t("Pause task", "暂停任务")}
                            </Button>
                            <span className="pt-task-settings-vdiv" aria-hidden />
                            <Button variant="ghost" size="medium" disabled={ended} onClick={endTask}>
                              {t("End task", "结束任务")}
                            </Button>
                            <span className="pt-task-settings-vdiv" aria-hidden />
                            <Button variant="ghost" size="medium" onClick={() => setConfirmDelete(true)}>
                              <span className="pt-task-settings-danger">{t("Delete task", "删除任务")}</span>
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Section>
                  <Section title={t("Team", "团队信息")}>
                    <div className="pt-task-settings-card">
                      <div className="pt-task-settings-org">
                        <span className="pt-task-settings-org-icon">
                          <BuildingIcon />
                        </span>
                        星河数据科技
                      </div>
                      <div className="pt-task-settings-stats">
                        {STATS.map((s) => (
                          <div key={s.label} className="pt-task-settings-stat">
                            <span className="pt-task-settings-stat-label">
                              <span className="pt-task-settings-stat-icon">
                                <UsersGroupIcon />
                              </span>
                              {s.label}
                            </span>
                            <span className="pt-task-settings-stat-value">{s.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Section>
                </>
              )}
              {tab === "labels" && (
                <Section title={t("Labels", "标签配置")}>
                  <div className="pt-task-settings-card">
                    <Field label={t("Label group", "标签组名称")}>
                      <Input
                        placeholder={t("Enter", "请输入")}
                        value={draft.labelGroup}
                        onChange={(e) => set("labelGroup", e.target.value)}
                      />
                    </Field>
                    <Toggle
                      label={t("Allow multiple labels per object", "允许同一对象标注多个标签")}
                      checked={draft.multiLabel}
                      onChange={(v) => set("multiLabel", v)}
                    />
                  </div>
                </Section>
              )}
              {tab === "tools" && (
                <Section title={t("Tools", "工具配置")}>
                  <div className="pt-task-settings-card">
                    <Field label={t("Annotation tool", "标注工具")}>
                      <Select
                        value={draft.tool}
                        onChange={(v) => set("tool", String(v))}
                        options={[
                          { value: "image", label: t("Image", "图像") },
                          { value: "point-cloud", label: t("Point cloud 3D", "点云3D") },
                          { value: "text", label: t("Text", "文本") },
                          { value: "audio", label: t("Audio", "音频") },
                        ]}
                      />
                    </Field>
                    <Toggle label={t("Autosave", "自动保存")} checked={draft.autosave} onChange={(v) => set("autosave", v)} />
                  </div>
                </Section>
              )}
            </div>
          </div>
          <div className="pt-task-settings-bar">
            <Button variant="secondary" className="pt-task-settings-barbtn" onClick={cancel}>
              {t("Cancel", "取消")}
            </Button>
            <Button variant="primary" className="pt-task-settings-barbtn" onClick={save}>
              {t("Save", "保存")}
            </Button>
          </div>
        </main>
      </div>
      <Dialog
        open={confirmDelete}
        status="error"
        title={t("Delete this task?", "删除该任务？")}
        okText={t("Delete", "删除")}
        cancelText={t("Cancel", "取消")}
        onClose={() => setConfirmDelete(false)}
        onOk={() => {
          setConfirmDelete(false);
          setTaskStatus("ended");
          toast.success(t("Delete request submitted", "已提交删除请求"));
        }}
      >
        {t(
          `“${TASK_NAME}” and its data entries will be removed. This cannot be undone.`,
          `「${TASK_NAME}」及其数据条目将被删除，且无法恢复。`,
        )}
      </Dialog>
      <Toaster />
    </div>
  );
}
