"use client";

/*
 * Demos for components the library playground doesn't cover (AVPlayer, Questionnaire,
 * IconButton). Same layout conventions as the playground demos: a 40px padded wrap,
 * one block per variant or mode. Content comes from each component's index.md.
 */

import { useState, type ReactNode } from "react";
import {
  AVPlayer,
  BellIcon,
  IconButton,
  MoreIcon,
  Questionnaire,
  SettingsIcon,
  TrashIcon,
  type Question,
  type QuestionnaireValue,
} from "@molar/design-system";

function Block({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <h2 style={{ fontSize: 14, fontWeight: 600, color: "var(--molar-system-neutral-foreground-1)" }}>{title}</h2>
      {note && <p style={{ color: "var(--molar-system-neutral-foreground-4)" }}>{note}</p>}
      {children}
    </section>
  );
}

const wrap = { padding: 40, display: "flex", flexDirection: "column", gap: 40 } as const;

export function AVPlayerDemo() {
  const [speed, setSpeed] = useState(1);
  return (
    <div style={wrap}>
      <Block title="Audio" note="播放 / 暂停 · 静音 · 重置（回到 0 秒）· 倍速">
        <div style={{ width: 360 }}>
          <AVPlayer name="Audio_1" src="/media/sample-audio.m4a" />
        </div>
      </Block>
      <Block title="Video" note="画面在上，控制条在下；播放 / 暂停 · 静音 · 循环 · 全屏 · 倍速；点画面也能播放 / 暂停">
        <div style={{ width: 480 }}>
          <AVPlayer type="video" name="Video_1" src="/media/sample-video.mp4" speed={speed} onSpeedChange={setSpeed} />
        </div>
        <p style={{ color: "var(--molar-system-neutral-foreground-4)" }}>受控倍速：{speed}×</p>
      </Block>
    </div>
  );
}

const QUESTIONS: Question[] = [
  {
    key: "clear",
    title: "图像是否清晰？",
    options: [
      { key: "yes", label: "清晰" },
      { key: "no", label: "不清晰" },
    ],
    children: [
      {
        key: "why",
        title: "不清晰的原因",
        type: "multiple",
        trigger: "no",
        options: [
          { key: "blur", label: "模糊" },
          { key: "dark", label: "过暗" },
        ],
      },
    ],
  },
  { key: "note", title: "备注", type: "text" },
];

export function QuestionnaireDemo() {
  const [selected, setSelected] = useState<string | null>("clear");
  const [answers, setAnswers] = useState<QuestionnaireValue>({});
  return (
    <div style={{ ...wrap, flexDirection: "row", flexWrap: "wrap", alignItems: "flex-start" }}>
      <Block title="Edit" note="显示题型药丸，点卡片选中，子问题全部展开、不缩进">
        <div style={{ width: 420 }}>
          <Questionnaire name="questionnaire_1" questions={QUESTIONS} selectedKey={selected} onSelect={setSelected} />
        </div>
      </Block>
      <Block title="Preview" note="可以勾选 / 输入，选「不清晰」后出现子问题">
        <div style={{ width: 420 }}>
          <Questionnaire name="questionnaire_1" mode="preview" questions={QUESTIONS} value={answers} onChange={setAnswers} />
        </div>
        <code style={{ color: "var(--molar-system-neutral-foreground-4)" }}>{JSON.stringify(answers)}</code>
      </Block>
    </div>
  );
}

export function IconButtonDemo() {
  return (
    <div style={wrap}>
      <Block title="subtle（默认）" note="表格操作列、工具栏：#AAAAAA，悬停出现灰底">
        <div style={{ display: "flex", gap: 16 }}>
          <IconButton icon={<MoreIcon />} aria-label="更多" />
          <IconButton icon={<TrashIcon />} aria-label="删除" />
          <IconButton icon={<MoreIcon />} aria-label="更多" disabled />
        </div>
      </Block>
      <Block title="default" note="顶栏右侧图标：同样外观，悬停带 .12s 过渡">
        <div style={{ display: "flex", gap: 16 }}>
          <IconButton variant="default" icon={<SettingsIcon />} aria-label="设置" />
          <IconButton variant="default" icon={<BellIcon />} aria-label="通知" />
        </div>
      </Block>
    </div>
  );
}
