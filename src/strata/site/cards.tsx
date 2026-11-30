"use client";

import { cn } from "@/lib/utils";
import { localizeComponent, type ComponentEntry } from "../content/components";
import { categoryLabel } from "../content/labels";
import { localizePattern, type PatternRaw } from "../content/patterns";
import { useLang, useT } from "../i18n/context";
import { Link } from "../i18n/link";
import { ComponentPreview } from "../previews/component-previews";
import { MolarScreen } from "./pattern-stage";

/**
 * Catalog card in the shape of the reference's "How it works" cards: 28px border card, text
 * on top, a live (inert) preview below a hairline that scales up on hover.
 */
export function ComponentCard({ entry, headingLevel = "h3" }: { entry: ComponentEntry; headingLevel?: "h2" | "h3" }) {
  const lang = useLang();
  const c = localizeComponent(entry, lang);
  const H = headingLevel;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-bg transition-colors duration-300 ease-[var(--ease-strata)] hover:border-fg/20 has-[a:focus-visible]:ring-focus">
      <div className="p-6">
        <div className="flex items-center gap-2.5">
          <H className="min-w-0 truncate text-[length:var(--text-h3)] font-semibold tracking-[-0.01em]">
            <Link href={`/components/${c.slug}`} className="outline-none after:absolute after:inset-0 after:z-10 after:content-['']">
              {c.name}
            </Link>
          </H>
          <span className="inline-flex h-6 shrink-0 items-center rounded-full border border-line px-2.5 text-[0.75rem] font-medium text-fg-2">{categoryLabel(c.category, lang)}</span>
        </div>
        {lang === "zh" && <p className="mt-0.5 text-[0.875rem] font-medium text-fg-2">{c.nameZh}</p>}
        <p className="mt-1.5 text-[0.9375rem] leading-[1.45] text-fg-2">{c.description}</p>
      </div>
      <div className="relative min-h-[11.5rem] flex-1 overflow-hidden border-t border-line bg-[#0b0d0e]">
        <div
          inert
          aria-hidden
          className="absolute inset-0 transition-transform duration-[600ms] ease-[var(--ease-strata)] group-hover:scale-[1.05]"
        >
          <ComponentPreview slug={c.slug} className="h-full w-full" pad={20} />
        </div>
      </div>
    </article>
  );
}

export function PatternThumb({ slug, className }: { slug: string; className?: string }) {
  return (
    <div inert aria-hidden className={cn("overflow-hidden rounded-[14px]", className)}>
      <MolarScreen slug={slug} interactive={false} />
    </div>
  );
}

/**
 * Pattern card in the shape of the reference's preset carousel cards: a 4:5 coal tile with the
 * live page inside, a glass label pill, and a caption underneath.
 */
export function PatternCard({ pattern, className }: { pattern: PatternRaw; className?: string }) {
  const lang = useLang();
  const t = useT();
  const p = localizePattern(pattern, lang);
  return (
    <figure className={cn("group relative", className)}>
      <div className="relative aspect-[6/5] overflow-hidden rounded-[28px] bg-coal">
        <div className="absolute inset-x-5 top-6 origin-top transition-transform duration-[600ms] ease-[var(--ease-strata)] group-hover:scale-[1.03]">
          <PatternThumb slug={p.slug} />
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-6 flex justify-center px-4">
          <span className="flex items-center gap-2.5 rounded-full border border-white/25 bg-white/15 px-4 py-1.5 backdrop-blur-md">
            <span className="text-[0.9375rem] font-semibold text-white">{p.name}</span>
          </span>
        </div>
      </div>
      <figcaption className="mt-4 px-1 text-[0.9375rem] leading-[1.5] text-fg-2">
        <Link
          href={`/patterns/${p.slug}`}
          className="font-medium text-fg outline-none after:absolute after:inset-0 after:z-10 after:rounded-[28px] after:content-[''] focus-visible:after:ring-focus"
        >
          {p.name}
          {t(".", "。")}
        </Link>{" "}
        {p.summary}
      </figcaption>
    </figure>
  );
}
