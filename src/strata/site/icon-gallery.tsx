"use client";

import { useState, type ComponentType, type SVGProps } from "react";
import * as Molar from "@molar/design-system";
import { useT } from "../i18n/context";

const ICONS = Object.entries(Molar)
  .filter(([name, value]) => name.endsWith("Icon") && typeof value === "function" && !["ToolTypeIcon", "NodeCardIcon"].includes(name))
  .sort(([a], [b]) => a.localeCompare(b)) as [string, ComponentType<SVGProps<SVGSVGElement>>][];

/** Every icon exported by @molar/design-system, rendered live. Click to copy its import. */
export function IconGallery() {
  const t = useT();
  const [q, setQ] = useState("");
  const [copied, setCopied] = useState<string | null>(null);
  const shown = ICONS.filter(([name]) => name.toLowerCase().includes(q.trim().toLowerCase()));
  const copy = (name: string) => {
    navigator.clipboard?.writeText(`import { ${name} } from "@molar/design-system";`).then(() => {
      setCopied(name);
      setTimeout(() => setCopied((c) => (c === name ? null : c)), 1500);
    });
  };
  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t("Filter icons", "筛选图标")}
          aria-label={t("Filter icons", "筛选图标")}
          className="h-10 w-64 rounded-full border border-line bg-bg px-4 text-[0.875rem] outline-none focus-visible:ring-focus"
        />
        <span className="nums text-[0.8125rem] text-fg-2" aria-live="polite">
          {t(`${shown.length} of ${ICONS.length} icons`, `共 ${ICONS.length} 个图标，显示 ${shown.length} 个`)}
        </span>
      </div>
      <ul className="molar-scope mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-[#242628] sm:grid-cols-3 xl:grid-cols-4">
        {shown.map(([name, Svg]) => (
          <li key={name} className="bg-[#0b0d0e]">
            <button
              type="button"
              onClick={() => copy(name)}
              title={t(`Copy import for ${name}`, `复制 ${name} 的引入语句`)}
              className="flex w-full items-center gap-3 px-4 py-3 text-left text-[#aaaaaa] transition-colors hover:bg-[#17191a] hover:text-[#f2f2f2]"
            >
              <span className="flex size-6 shrink-0 items-center justify-center [&>svg]:size-4">
                <Svg />
              </span>
              <span className="truncate font-mono text-[11px]">{copied === name ? t("Copied", "已复制") : name}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
