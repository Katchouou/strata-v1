"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { libraryPackage, libraryVersion, type ComponentEntry } from "../content/components";
import { categoryLabel } from "../content/labels";
import { formatDay } from "../i18n";
import { useLang, useT } from "../i18n/context";
import { Link } from "../i18n/link";
import { Icon, type IconName } from "../ui/icons";
import { Reveal } from "./reveal";

/** nor.ma's 1040px content column with 24/32px gutters. `wide` is used by docs pages with sidebars. */
export function Container({ children, className, wide }: { children: ReactNode; className?: string; wide?: boolean }) {
  return <div className={cn("mx-auto w-full px-6 sm:px-8", wide ? "max-w-[1200px]" : "max-w-[1040px]", className)}>{children}</div>;
}

/** The reference's small rounded label (its "Free worldwide shipping" pill). */
export function Pill({ children, className, tone = "light" }: { children: ReactNode; className?: string; tone?: "light" | "glass" | "subtle" }) {
  return (
    <span
      className={cn(
        "inline-flex select-none items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 text-[0.8125rem] font-medium",
        tone === "glass" ? "bg-white/15 text-white/80" : tone === "subtle" ? "bg-subtle text-fg-2" : "bg-bg text-fg-2",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Section heading in nor.ma's rhythm: a short headline ending in a period, one supporting sentence. */
export function SectionHead({ title, intro, action, id, className }: { title: ReactNode; intro?: ReactNode; action?: ReactNode; id?: string; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-x-8 gap-y-4", className)}>
      <div>
        <h2 id={id} className="max-w-[20ch] text-[length:var(--text-h2)] font-semibold leading-[1.1] tracking-[-0.015em] text-balance">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-[48ch] text-[length:var(--text-body-lg)] leading-[1.5] text-fg-2">{intro}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/**
 * Top of every inner page: the reference's inset 28px hero card, here in paper-2, with the
 * two-tone headline (muted first sentence, ink second).
 */
export function PageHero({
  pill,
  muted,
  title,
  intro,
  breadcrumb,
  children,
  wide,
}: {
  pill?: ReactNode;
  muted?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  breadcrumb?: ReactNode;
  children?: ReactNode;
  wide?: boolean;
}) {
  return (
    <section className="px-3 pt-3 sm:px-4 sm:pt-4">
      <div className="mx-auto max-w-[1920px] rounded-[28px] bg-subtle">
        <Container wide={wide} className="pb-12 pt-28 sm:pb-16 sm:pt-36">
          {(breadcrumb || pill) && <Reveal>{breadcrumb ?? <div className="flex">{<Pill>{pill}</Pill>}</div>}</Reveal>}
          <Reveal delay={80}>
            <h1 className="mt-7 max-w-[22ch] text-[length:var(--text-display)] font-semibold leading-[1.02] tracking-[-0.03em] text-balance">
              {muted && (
                <>
                  <span className="text-fg-2">{muted}</span>
                  <br />
                </>
              )}
              {title}
            </h1>
          </Reveal>
          {intro && (
            <Reveal delay={160}>
              <p className="mt-5 max-w-[52ch] text-[length:var(--text-body-lg)] leading-[1.5] text-fg-2">{intro}</p>
            </Reveal>
          )}
          {children && (
            <Reveal delay={200}>
              <div className="mt-8">{children}</div>
            </Reveal>
          )}
        </Container>
      </div>
    </section>
  );
}

/** A date in the reader's language ("Nov 18, 2026" / "2026年11月18日"). */
export function Day({ iso, className }: { iso: string; className?: string }) {
  const lang = useLang();
  return (
    <time dateTime={iso} className={className}>
      {formatDay(iso, lang)}
    </time>
  );
}

/** The reference's quiet "Read all →" link. */
export function ArrowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("group inline-flex shrink-0 items-center gap-1.5 text-[0.875rem] font-medium text-fg-2 transition-colors hover:text-fg", className)}>
      {children}
      <Icon name="arrow-right" size={14} className="transition-transform duration-300 ease-[var(--ease-strata)] group-hover:translate-x-1" />
    </Link>
  );
}

/** The reference's black "Order →" pill. `tone="paper"` is the white version used on dark bands. */
export function PrimaryLink({
  href,
  children,
  icon,
  className,
  arrow = true,
  tone = "ink",
}: {
  href: string;
  children: ReactNode;
  icon?: IconName;
  className?: string;
  arrow?: boolean;
  tone?: "ink" | "paper";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex h-12 shrink-0 items-center justify-center gap-2.5 rounded-full px-7 text-[1rem] font-semibold transition-[background-color,transform] duration-200 ease-[var(--ease-strata)] active:scale-[0.99]",
        tone === "ink" ? "bg-inverse text-on-inverse hover:bg-inverse/90" : "bg-white text-[#0a0a0a] hover:bg-white/90",
        className,
      )}
    >
      {icon && <Icon name={icon} size={16} />}
      {children}
      {arrow && <Icon name="arrow-right" size={16} className="transition-transform duration-300 ease-[var(--ease-strata)] group-hover:translate-x-1" />}
    </Link>
  );
}

export function SecondaryLink({ href, children, icon, className, external }: { href: string; children: ReactNode; icon?: IconName; className?: string; external?: boolean }) {
  const cls = cn("inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-line bg-bg px-6 text-[1rem] font-semibold text-fg transition-colors hover:border-fg/30", className);
  const body = (
    <>
      {icon && <Icon name={icon} size={16} />}
      {children}
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls}>
      {body}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {body}
    </Link>
  );
}

export function ComponentMeta({ entry }: { entry: ComponentEntry }) {
  const lang = useLang();
  const t = useT();
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.75rem] text-fg-2">
      <span className="inline-flex h-6 items-center rounded-full border border-line px-2.5 font-medium">{categoryLabel(entry.category, lang)}</span>
      <span className="nums font-mono">
        {libraryPackage} v{libraryVersion}
      </span>
      <span>{t(`${entry.exports.length} exports`, `${entry.exports.length} 个导出`)}</span>
      <span className="inline-flex items-center gap-1">
        <Icon name="figma" size={12} />
        Figma
      </span>
      <span className="inline-flex items-center gap-1">
        <Icon name="code" size={12} />
        React
      </span>
    </div>
  );
}
