"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useLang, useT } from "../i18n/context";
import { Icon } from "../ui/icons";
import { useToast } from "../ui/overlay";

async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Fallback for browsers that block the async clipboard API.
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    return ok;
  }
}

/** Copy button with inline "Copied" feedback plus a toast for screen readers. */
export function CopyButton({ text, label: labelProp, what: whatProp, className, variant = "ghost" }: { text: string; label?: string; what?: string; className?: string; variant?: "ghost" | "solid" }) {
  const lang = useLang();
  const t = useT();
  const label = labelProp ?? t("Copy", "复制");
  const what = whatProp ?? t("Code", "代码");
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const toast = useToast();
  return (
    <button
      type="button"
      onClick={async () => {
        const ok = await writeClipboard(text);
        setState(ok ? "copied" : "failed");
        toast.add(
          ok
            ? { title: t(`${what} copied`, `${what}已复制`), type: "success" }
            : { title: t("Couldn’t copy", "复制失败"), description: t("Select the text and copy it manually.", "请选中文字后手动复制。"), type: "danger" },
        );
        window.setTimeout(() => setState("idle"), 1800);
      }}
      aria-label={state === "copied" ? t("Copied", "已复制") : lang === "zh" ? `${label}${what}` : `${label} ${what.toLowerCase()}`}
      className={cn(
        "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-[0.75rem] font-medium transition-colors",
        variant === "solid" ? "bg-inverse text-on-inverse hover:bg-inverse/85" : "text-fg-2 hover:bg-muted hover:text-fg",
        state === "copied" && variant === "ghost" && "text-success",
        className,
      )}
    >
      <Icon name={state === "copied" ? "check" : "copy"} size={14} />
      <span aria-live="polite">{state === "copied" ? t("Copied", "已复制") : state === "failed" ? t("Copy failed", "复制失败") : label}</span>
    </button>
  );
}

export function CodeBlock({ code, title, language = "tsx", className, what }: { code: string; title?: string; language?: string; className?: string; what?: string }) {
  return (
    <figure className={cn("overflow-hidden rounded-2xl border border-line bg-subtle", className)}>
      <figcaption className="flex items-center justify-between gap-3 border-b border-line py-1.5 pl-5 pr-1.5">
        <span className="truncate font-mono text-[0.75rem] text-fg-2">{title ?? language}</span>
        <CopyButton text={code} what={what} />
      </figcaption>
      <pre className={cn("overflow-x-auto px-5 py-4 text-[0.8125rem] leading-[1.65]", language === "text" && "whitespace-pre-wrap")}>
        <code className="font-mono text-fg">{code}</code>
      </pre>
    </figure>
  );
}

/**
 * One-line command in the reference's email-pill shape: rounded-full field with a solid pill
 * button. `glass` sits on the dark hero; `ink` is the full-width black pill.
 */
export function CommandLine({ command, className, tone = "default" }: { command: string; className?: string; tone?: "default" | "glass" | "ink" }) {
  const t = useT();
  return (
    <div
      className={cn(
        "flex min-w-0 items-center gap-2 rounded-full p-1.5 ps-5",
        tone === "glass" ? "border border-white/20 bg-white/10 text-white" : tone === "ink" ? "h-12 bg-inverse text-on-inverse" : "border border-line bg-bg text-fg",
        className,
      )}
    >
      <span aria-hidden className={cn("font-mono text-[0.8125rem]", tone === "default" ? "text-fg-3" : "opacity-50")}>
        $
      </span>
      <code className="min-w-0 flex-1 truncate font-mono text-[0.8125rem]">{command}</code>
      <CopyButton
        text={command}
        what={t("Command", "命令")}
        className={cn("h-9 px-4", tone === "default" ? "bg-inverse text-on-inverse hover:bg-inverse/85 hover:text-on-inverse" : "bg-white text-[#0a0a0a] hover:bg-white/90 hover:text-[#0a0a0a]")}
      />
    </div>
  );
}
