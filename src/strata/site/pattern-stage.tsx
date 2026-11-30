"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useLang, useT } from "../i18n/context";
import { Icon } from "../ui/icons";

const SCREEN_W = 1440;
const SCREEN_H = 900;

/**
 * A Molar pattern screen: the real 1440×900 page from /embed/[lang]/patterns/[slug],
 * in an iframe scaled to the available width. `interactive={false}` makes it a thumbnail.
 */
export function MolarScreen({ slug, interactive = true, className, title }: { slug: string; interactive?: boolean; className?: string; title?: string }) {
  const lang = useLang();
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / SCREEN_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className={cn("relative w-full overflow-hidden bg-[#0b0d0e]", className)} style={{ aspectRatio: `${SCREEN_W} / ${SCREEN_H}` }}>
      {scale > 0 && (
        <iframe
          src={`/embed/${lang}/patterns/${slug}`}
          title={title ?? slug}
          loading="lazy"
          tabIndex={interactive ? undefined : -1}
          aria-hidden={interactive ? undefined : true}
          className={cn("absolute left-0 top-0 origin-top-left border-0", !interactive && "pointer-events-none")}
          style={{ width: SCREEN_W, height: SCREEN_H, transform: `scale(${scale})` }}
        />
      )}
    </div>
  );
}

/** Pattern detail stage: the live screen with a caption bar and a full-screen link. */
export function PatternStage({ slug, title }: { slug: string; title: string }) {
  const lang = useLang();
  const t = useT();
  return (
    <figure className="overflow-hidden rounded-[28px] bg-[#0b0d0e] text-white">
      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3 text-[0.8125rem] text-white/60">
        <span>{t("Live page · 1440 × 900, scaled to fit", "真实页面 · 1440 × 900，按宽度缩放")}</span>
        <a href={`/embed/${lang}/patterns/${slug}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-medium text-white/80 hover:text-white">
          {t("Open at full size", "按原尺寸打开")}
          <Icon name="external" size={13} />
        </a>
      </figcaption>
      <MolarScreen slug={slug} title={title} />
    </figure>
  );
}
