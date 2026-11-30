"use client";

import type { ComponentType } from "react";
import { Toaster } from "@molar/design-system";
import { ButtonDemo } from "../../../vendor/molar-design/playground/demos/ButtonDemo";
import { CheckboxDemo } from "../../../vendor/molar-design/playground/demos/CheckboxDemo";
import { DatePickerDemo } from "../../../vendor/molar-design/playground/demos/DatePickerDemo";
import { DialogDemo } from "../../../vendor/molar-design/playground/demos/DialogDemo";
import { DropdownDemo } from "../../../vendor/molar-design/playground/demos/DropdownDemo";
import { FieldDemo } from "../../../vendor/molar-design/playground/demos/FieldDemo";
import { InputDemo } from "../../../vendor/molar-design/playground/demos/InputDemo";
import { NavHeaderDemo } from "../../../vendor/molar-design/playground/demos/NavHeaderDemo";
import { NodeCardDemo } from "../../../vendor/molar-design/playground/demos/NodeCardDemo";
import { SearchFilterDemo } from "../../../vendor/molar-design/playground/demos/SearchFilterDemo";
import { SidePanelDemo } from "../../../vendor/molar-design/playground/demos/SidePanelDemo";
import { SwitcherToggleDemo } from "../../../vendor/molar-design/playground/demos/SwitcherToggleDemo";
import { TableDemo } from "../../../vendor/molar-design/playground/demos/TableDemo";
import { TabsDemo } from "../../../vendor/molar-design/playground/demos/TabsDemo";
import { ToastDemo } from "../../../vendor/molar-design/playground/demos/ToastDemo";
import { ToolDemo } from "../../../vendor/molar-design/playground/demos/ToolDemo";
import { TooltipDemo } from "../../../vendor/molar-design/playground/demos/TooltipDemo";
import "../../../vendor/molar-design/playground/playground.css";
import { FULLSCREEN_DEMOS, type DemoKey } from "../content/components";
import type { Lang } from "../i18n";
import { useT } from "../i18n/context";
import { AVPlayerDemo, IconButtonDemo, QuestionnaireDemo } from "../molar/demos/extra";
import { InToolReviewDemo } from "../molar/demos/intool-review";
import { Icon } from "../ui/icons";

/** Demo components and the source file each comes from (shown as the stage caption). */
const DEMOS: Record<DemoKey, { Comp: ComponentType; file: string }> = {
  button: { Comp: ButtonDemo, file: "playground/demos/ButtonDemo.tsx" },
  input: { Comp: InputDemo, file: "playground/demos/InputDemo.tsx" },
  field: { Comp: FieldDemo, file: "playground/demos/FieldDemo.tsx" },
  checkbox: { Comp: CheckboxDemo, file: "playground/demos/CheckboxDemo.tsx" },
  "switcher-toggle": { Comp: SwitcherToggleDemo, file: "playground/demos/SwitcherToggleDemo.tsx" },
  tabs: { Comp: TabsDemo, file: "playground/demos/TabsDemo.tsx" },
  toast: { Comp: ToastDemo, file: "playground/demos/ToastDemo.tsx" },
  tooltip: { Comp: TooltipDemo, file: "playground/demos/TooltipDemo.tsx" },
  dialog: { Comp: DialogDemo, file: "playground/demos/DialogDemo.tsx" },
  table: { Comp: TableDemo, file: "playground/demos/TableDemo.tsx" },
  "search-filter": { Comp: SearchFilterDemo, file: "playground/demos/SearchFilterDemo.tsx" },
  dropdown: { Comp: DropdownDemo, file: "playground/demos/DropdownDemo.tsx" },
  datepicker: { Comp: DatePickerDemo, file: "playground/demos/DatePickerDemo.tsx" },
  "nav-header": { Comp: NavHeaderDemo, file: "playground/demos/NavHeaderDemo.tsx" },
  sidepanel: { Comp: SidePanelDemo, file: "playground/demos/SidePanelDemo.tsx" },
  nodecard: { Comp: NodeCardDemo, file: "playground/demos/NodeCardDemo.tsx" },
  tool: { Comp: ToolDemo, file: "playground/demos/ToolDemo.tsx" },
  intool: { Comp: InToolReviewDemo, file: "playground/demos/InToolReview.tsx" },
  avplayer: { Comp: AVPlayerDemo, file: "site demo (not in the library playground)" },
  questionnaire: { Comp: QuestionnaireDemo, file: "site demo (not in the library playground)" },
  iconbutton: { Comp: IconButtonDemo, file: "site demo (not in the library playground)" },
};


export function FullscreenDemo({ demo }: { demo: string }) {
  const entry = DEMOS[demo as DemoKey];
  if (!entry) return null;
  return <entry.Comp />;
}

/**
 * The library's canonical demo for a component, live, on a dark Molar surface at its real
 * size. Long demos scroll inside the stage.
 */
export function MolarDemo({ demo, lang }: { demo: DemoKey; lang: Lang }) {
  const t = useT();
  const { Comp, file } = DEMOS[demo];
  const fullscreen = FULLSCREEN_DEMOS.includes(demo);
  const embedHref = `/embed/${lang}/demos/${demo}`;
  return (
    <figure className="overflow-hidden rounded-[28px] bg-[#0b0d0e] text-white">
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3 text-[0.8125rem] text-white/60">
        <span className="font-mono text-[0.75rem]">{file}</span>
        {fullscreen ? (
          <a href={embedHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-medium text-white/80 hover:text-white">
            {t("Open full screen", "全屏打开")}
            <Icon name="external" size={13} />
          </a>
        ) : (
          <span>{t("Live component · scroll inside the stage", "真实组件 · 可在区域内滚动")}</span>
        )}
      </figcaption>
      {fullscreen ? (
        <iframe src={embedHref} title={t("In-tool review workspace demo", "工具内审核工作台示例")} className="block h-[760px] w-full border-0" loading="lazy" />
      ) : (
        <div className="molar-scope max-h-[78vh] overflow-auto overscroll-contain">
          <Comp />
        </div>
      )}
    </figure>
  );
}

/** Mount once per page that shows demos: several playground demos call toast(). */
export function MolarToaster() {
  return <Toaster />;
}

