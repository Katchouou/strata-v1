import type { Metadata } from "next";
import { site } from "./config";
import { localizeHref, type Lang } from "./i18n";

/** Page metadata with the title template and en / zh-CN alternates for one path ("/components"). */
export function pageMeta(lang: Lang, path: string, title: string | null, description: string): Metadata {
  const tagline = lang === "zh" ? site.taglineZh : site.tagline;
  return {
    title: title ? `${title} · ${site.name}` : `${site.name}: ${tagline}`,
    description,
    alternates: { languages: { en: localizeHref(path, "en"), "zh-CN": localizeHref(path, "zh") } },
  };
}
