"use client";

import { useState } from "react";
import {
  DotsIcon,
  FunnelOutlineIcon,
  InToolLayout,
  ListSortIcon,
  Pagination,
  SidePanelLabel,
  SidePanelList,
  SidePanelNodeGroup,
  SidePanelNodeItem,
  SidePanelToolbar,
  Toast,
  ToolCanvas,
  TuningIcon,
  type InToolAction,
  type SidePanelLabelStatus,
  type ToolCanvasColumn,
} from "@molar/design-system";
import type { Lang } from "@/strata/i18n";
import "./in-tool.css";

/**
 * In-tool annotation workspace. Composed the way the Skill composes it, from the library's
 * intool/index.md and playground/demos/InToolReview.tsx: InToolLayout with its default
 * 标注 / 只读 switcher and 放弃 / 打回 / 提交标注 decisions, a ToolCanvas in preview, the tool
 * SidePanel (标注 / 修订) and the frames Pagination. The library ships these components in
 * Chinese only, so `lang` is unused.
 */
const DOG = "A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households.";
const COLUMNS: ToolCanvasColumn[] = [
  {
    key: "left",
    containers: [
      { key: "image-box", name: "Container_1", items: [{ key: "image", type: "image", name: "Image_1", src: "/media/sample-image.png", imageFit: "contain" }] },
      { key: "text-box", name: "Container_1", items: [{ key: "text", type: "text", name: "Text_1", content: DOG }, { key: "md", type: "markdown", name: "Markdown_1", content: DOG }] },
    ],
  },
  {
    key: "right",
    containers: [
      { key: "audio-box", name: "Container_1", items: [{ key: "audio", type: "audio", name: "Audio_1", src: "/media/sample-audio.m4a" }] },
      { key: "video-box", name: "Container_1", items: [{ key: "video", type: "video", name: "Video_1", src: "/media/sample-video.mp4" }] },
    ],
  },
];
const ACTION_LABEL: Record<InToolAction, string> = { document: "文档", restart: "重置", save: "保存", settings: "设置", help: "帮助", info: "信息" };
// Figma 2878:52982: row 1 标注完成, row 3 标注一半, the rest 未标注 (same as SidePanelDemo).
const STATUS: Record<number, SidePanelLabelStatus> = { 1: "done", 3: "partial" };

export function InToolScreen(_props: { lang: Lang }) {
  const [mode, setMode] = useState("标注");
  const [panelTab, setPanelTab] = useState("标注");
  const [frame, setFrame] = useState(3);
  const [labels, setLabels] = useState([1, 2, 3, 4, 5, 6, 7, 8]);
  const [notice, setNotice] = useState("");
  const [epoch, setEpoch] = useState(0);

  const onAction = (action: InToolAction) => {
    if (action === "restart") {
      setEpoch((v) => v + 1);
      setFrame(3);
    }
    setNotice(ACTION_LABEL[action]);
  };

  return (
    <div className="pt-in-tool">
      <InToolLayout
        header={{
          taskTitle: "任务名 · 当前条目名",
          taskMenu: { items: [{ key: "current", label: "任务名 · 当前条目名" }] },
          mode,
          onModeChange: setMode,
          onAction,
          onBack: () => setNotice("返回"),
          onDecision: (action) => setNotice({ abandon: "放弃", reject: "打回", submit: "提交标注" }[action]),
        }}
        sidePanel={
          <>
            <SidePanelToolbar
              options={["标注", "修订"]}
              value={panelTab}
              onChange={setPanelTab}
              actions={[
                { key: "list", label: "列表", icon: <ListSortIcon /> },
                { key: "settings", label: "设置", icon: <TuningIcon /> },
                { key: "filter", label: "筛选", icon: <FunnelOutlineIcon /> },
                { key: "more", label: "更多", icon: <DotsIcon /> },
              ].map((a) => ({ ...a, onClick: () => setNotice(a.label) }))}
            />
            {panelTab === "标注" && (
              <SidePanelList>
                {labels.map((n) => (
                  <SidePanelLabel
                    key={n}
                    index={1}
                    name="标签名称"
                    frame="第n帧"
                    status={STATUS[n] ?? "none"}
                    onLock={() => setNotice("锁定")}
                    onHide={() => setNotice("隐藏")}
                    onDelete={() => setLabels((cur) => cur.filter((x) => x !== n))}
                  />
                ))}
              </SidePanelList>
            )}
            <SidePanelNodeGroup caption="节点：整数团队123验收" title="标签/组">
              <SidePanelNodeItem index={1} name="标签名称" frame="第n帧" reason="判错原因：场景判断需要修订" />
              <SidePanelNodeItem index={1} name="标签名称" frame="第n帧" reason="判错原因：场景判断需要修订" />
            </SidePanelNodeGroup>
          </>
        }
        footer={
          <div className="pt-in-tool__footer">
            <span>操作</span>
            <Pagination type="frames" pageCount={32} current={frame} onChange={setFrame} />
          </div>
        }
      >
        <ToolCanvas key={`${epoch}:${frame}`} mode="preview" defaultValue={COLUMNS} style={{ height: "100%", padding: 0 }} />
      </InToolLayout>
      {notice && (
        <div className="pt-in-tool__notice">
          <Toast onClose={() => setNotice("")}>{notice}</Toast>
        </div>
      )}
    </div>
  );
}
