"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { useLang, useT } from "../i18n/context";
import { StageCanvas, STAGES, statesFor, type StageOption } from "../molar/stages";

/** V0's segmented control, built from native radios so arrow keys work. */
function Segmented({ label, options, value, onChange }: { label: string; options: StageOption[]; value: string; onChange: (v: string) => void }) {
  const lang = useLang();
  const name = useId();
  return (
    <fieldset className="min-w-0">
      <legend className="mb-2 text-[0.8125rem] font-medium text-fg">{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <label
            key={o.value}
            className={cn(
              "relative inline-flex h-8 cursor-pointer items-center rounded-full border px-3.5 text-[0.8125rem] font-medium transition-colors has-[:focus-visible]:ring-focus",
              o.value === value ? "border-inverse bg-inverse text-on-inverse" : "border-line bg-bg text-fg-2 hover:border-fg/30 hover:text-fg",
            )}
          >
            <input type="radio" name={name} value={o.value} checked={o.value === value} onChange={() => onChange(o.value)} className="absolute inset-0 cursor-[inherit] opacity-0" />
            {lang === "zh" ? o.zh : o.en}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** V0's preview stage: one live component on a canvas, with variant and state controls below. */
export function MolarPreviewStage({ slug }: { slug: string }) {
  const lang = useLang();
  const t = useT();
  const def = STAGES[slug];
  const [variant, setVariant] = useState(def?.variants?.[0]?.value ?? "default");
  const [state, setState] = useState<string | null>(null);
  if (!def) return null;
  const states = statesFor(def, variant);
  const st = state && states.some((x) => x.value === state) ? state : states[0].value;
  return (
    <div className="overflow-hidden rounded-[28px] border border-line">
      <StageCanvas slug={slug} variant={variant} state={st} lang={lang} interactive className="h-[20rem] bg-[#0b0d0e]" />
      {(def.variants?.length ?? 0) > 1 || states.length > 1 ? (
        <div className="grid gap-4 border-t border-line bg-bg p-5 sm:grid-cols-2 sm:p-6">
          {def.variants && def.variants.length > 1 && <Segmented label={t("Variant", "变体")} options={def.variants} value={variant} onChange={setVariant} />}
          {states.length > 1 && <Segmented label={t("State", "状态")} options={states} value={st} onChange={setState} />}
        </div>
      ) : null}
    </div>
  );
}
