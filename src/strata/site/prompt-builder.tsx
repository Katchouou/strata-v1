"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import { componentBySlug } from "../content/components";
import { localizePattern, patternBySlug, patterns } from "../content/patterns";
import { useLang, useT } from "../i18n/context";
import { Link } from "../i18n/link";
import { ALL_STATES, buildInputJson, buildPrompt, componentOptions, DEFAULT_A11Y, DEFAULT_OUTPUT, defaultInput, deliveryLabel, skillLabel, validationChecklist, type Delivery, type GeneratePageInput } from "../content/skill";
import { FormField, Input, Select } from "../ui/forms";
import { Icon } from "../ui/icons";
import { CopyButton } from "./code-block";

function Segmented<T extends string>({ label, value, onChange, options }: { label: string; value: T; onChange: (v: T) => void; options: { value: T; label: string }[] }) {
  return (
    <fieldset>
      <legend className="mb-2 text-[0.8125rem] font-medium">{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => (
          <label
            key={o.value}
            className={cn(
              "relative inline-flex h-8 cursor-pointer items-center rounded-full border px-3.5 text-[0.8125rem] font-medium transition-colors has-[:focus-visible]:ring-focus",
              value === o.value ? "border-inverse bg-inverse text-on-inverse" : "border-line bg-bg text-fg-2 hover:border-fg/30 hover:text-fg",
            )}
          >
            <input type="radio" className="absolute inset-0 opacity-0" checked={value === o.value} onChange={() => onChange(o.value)} />
            {o.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function ToggleList({ label, options, value, onChange }: { label: string; options: { value: string; label: string }[]; value: string[]; onChange: (v: string[]) => void }) {
  return (
    <fieldset>
      <legend className="mb-2 text-[0.8125rem] font-medium">{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => {
          const on = value.includes(o.value);
          return (
            <label
              key={o.value}
              className={cn(
                "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-[0.8125rem] font-medium transition-colors has-[:focus-visible]:ring-focus",
                on ? "border-inverse bg-inverse text-on-inverse" : "border-line bg-bg text-fg-2 hover:border-fg/30 hover:text-fg",
              )}
            >
              <input type="checkbox" className="sr-only" checked={on} onChange={() => onChange(on ? value.filter((v) => v !== o.value) : [...value, o.value])} />
              {on && <Icon name="check" size={12} />}
              {o.label}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

/** Builds a GeneratePageInput, shows the prompt and JSON to copy, and validates them against the library. */
export function PromptBuilder() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const initialKey = `${params.get("pattern") ?? ""}|${params.get("component") ?? ""}`;
  return <BuilderForm key={initialKey} pattern={params.get("pattern") ?? undefined} component={params.get("component") ?? undefined} onPatternUrl={(slug) => router.replace(slug ? `${pathname}?pattern=${slug}#builder` : `${pathname}#builder`, { scroll: false })} />;
}

function BuilderForm({ pattern, component, onPatternUrl }: { pattern?: string; component?: string; onPatternUrl: (slug: string | null) => void }) {
  const lang = useLang();
  const t = useT();
  const [input, setInput] = useState<GeneratePageInput>(() => defaultInput({ pattern, component, lang }));
  const [tab, setTab] = useState<"prompt" | "json">("prompt");
  const set = <K extends keyof GeneratePageInput>(k: K, v: GeneratePageInput[K]) => setInput((i) => ({ ...i, [k]: v }));
  const prompt = useMemo(() => buildPrompt(input, lang), [input, lang]);
  const json = useMemo(() => buildInputJson(input), [input]);
  const checks = useMemo(() => validationChecklist(input, lang), [input, lang]);
  const passed = checks.filter((c) => c.pass).length;
  const source = component ? componentBySlug(component) : undefined;
  const patRaw = input.pattern ? patternBySlug(input.pattern) : undefined;
  const pat = patRaw && localizePattern(patRaw, lang);

  const choosePattern = (slug: string | null) => {
    const raw = slug ? patternBySlug(slug) : undefined;
    const p = raw && localizePattern(raw, lang);
    setInput((i) => ({ ...i, pattern: p?.slug, pageType: p?.name ?? i.pageType, goal: p?.goal ?? i.goal, components: raw ? raw.components : i.components }));
    onPatternUrl(slug);
  };

  return (
    <div className="grid gap-px overflow-hidden rounded-[28px] border border-line bg-line lg:grid-cols-[1fr_1.1fr]">
      <form className="flex flex-col gap-5 bg-bg p-5 sm:p-7" onSubmit={(e) => e.preventDefault()} aria-label={t("Skill input", "Skill 输入")}>
        {source && (
          <p className="rounded-2xl bg-accent-soft px-4 py-2.5 text-[0.8125rem] text-accent">
            {t("Started from ", "从 ")}
            <Link href={`/components/${source.slug}`} className="font-semibold underline underline-offset-4">
              {source.name}
            </Link>
            {pat ? t(` and its closest pattern, ${pat.name}.`, ` 及最接近的「${pat.name}」模式开始。`) : t(".", " 开始。")}
          </p>
        )}
        <FormField label={t("1 · Describe: who is the page for, and what must they get done?", "1 · 描述：页面给谁用，他们要完成什么？")}>
          {({ id }) => <Input id={id} value={input.goal} onChange={(e) => set("goal", e.target.value)} />}
        </FormField>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label={t("Page type", "页面类型")}>{({ id }) => <Input id={id} value={input.pageType} onChange={(e) => set("pageType", e.target.value)} />}</FormField>
          <FormField
            label={t("2 · Choose a pattern", "2 · 选择模式")}
            hint={
              pat ? (
                <Link className="underline underline-offset-4" href={`/patterns/${pat.slug}`}>
                  {t(`Open the ${pat.name} pattern`, `打开「${pat.name}」模式`)}
                </Link>
              ) : (
                t("Optional, but strongly recommended.", "可选，但强烈建议选择。")
              )
            }
          >
            {({ id, describedBy }) => (
              <Select
                id={id}
                describedBy={describedBy}
                value={input.pattern ?? "none"}
                onValueChange={(v) => choosePattern(v && v !== "none" ? v : null)}
                options={[{ value: "none", label: t("No pattern", "不使用模式") }, ...patterns.map((p) => ({ value: p.slug, label: localizePattern(p, lang).name }))]}
              />
            )}
          </FormField>
        </div>
        <ToggleList label={t("3 · Constrain: Molar components the page may use", "3 · 限定：页面可以使用的 Molar 组件")} options={componentOptions} value={input.components} onChange={(v) => set("components", v)} />
        <div className="grid gap-4 sm:grid-cols-2">
          <Segmented
            label={t("Screenshot", "截图")}
            value={input.screenshot ? "yes" : "no"}
            onChange={(v) => set("screenshot", v === "yes")}
            options={[
              { value: "no", label: t("Description only", "只有描述") },
              { value: "yes", label: t("Attaching one", "会附上截图") },
            ]}
          />
          <Segmented<Delivery>
            label={t("Delivery", "交付方式")}
            value={input.delivery}
            onChange={(v) => set("delivery", v)}
            options={(["react", "html", "figma"] as const).map((d) => ({ value: d, label: deliveryLabel(d, lang).replace(/（默认）| \(default\)/, "") }))}
          />
        </div>
        <ToggleList label={t("Required states", "必须覆盖的状态")} options={ALL_STATES.map((s) => ({ value: s, label: skillLabel(s, lang) }))} value={input.requiredStates} onChange={(v) => set("requiredStates", v)} />
        <ToggleList label={t("Accessibility", "无障碍")} options={DEFAULT_A11Y.map((s) => ({ value: s, label: skillLabel(s, lang) }))} value={input.accessibility} onChange={(v) => set("accessibility", v)} />
        <ToggleList label={t("Delivery notes", "交付说明")} options={DEFAULT_OUTPUT.map((s) => ({ value: s, label: skillLabel(s, lang) }))} value={input.output} onChange={(v) => set("output", v)} />
      </form>

      <div className="flex min-w-0 flex-col bg-subtle">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-bg px-4 py-2">
          <div role="tablist" aria-label={t("Skill input format", "Skill 输入格式")} className="flex gap-1">
            {(
              [
                ["prompt", t("4 · Request", "4 · 需求")],
                ["json", t("As JSON", "JSON 格式")],
              ] as const
            ).map(([v, label]) => (
              <button
                key={v}
                type="button"
                role="tab"
                aria-selected={tab === v}
                onClick={() => setTab(v)}
                className={cn("h-8 rounded-full px-3.5 text-[0.8125rem] font-medium", tab === v ? "bg-inverse text-on-inverse" : "text-fg-2 hover:text-fg")}
              >
                {label}
              </button>
            ))}
          </div>
          <CopyButton text={tab === "prompt" ? prompt : json} what={tab === "prompt" ? t("Request", "需求") : t("Skill input", "Skill 输入")} variant="solid" />
        </div>
        <pre role="tabpanel" className="max-h-[26rem] min-h-[16rem] overflow-auto whitespace-pre-wrap p-5 font-mono text-[0.8125rem] leading-[1.7] text-fg">
          {tab === "prompt" ? prompt : json}
        </pre>
        <div className="border-t border-line bg-bg p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="text-[0.875rem] font-semibold">{t("5 · Validate before you run it", "5 · 运行前先校验")}</p>
            <span className={cn("nums rounded-full px-2.5 py-0.5 text-[0.75rem] font-medium", passed === checks.length ? "bg-success-soft text-success" : "bg-warning-soft text-warning")}>
              {t(`${passed}/${checks.length} checks pass`, `${passed}/${checks.length} 项通过`)}
            </span>
          </div>
          <ul className="mt-3 flex flex-col gap-2">
            {checks.map((c) => (
              <li key={c.check} className="flex gap-2.5 text-[0.8125rem]">
                <Icon name={c.pass ? "check" : "alert"} size={15} className={cn("mt-0.5 shrink-0", c.pass ? "text-success" : "text-warning")} />
                <span>
                  <span className="font-medium">{c.check}</span>
                  <span className="block text-fg-2">{c.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
