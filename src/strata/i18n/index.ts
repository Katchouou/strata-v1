/**
 * Strata site i18n. English lives at "/", Chinese at "/zh". Every page receives its language
 * from the route group it is rendered in, so server and client always agree.
 *
 * Copy is written as inline pairs, t("English", "中文"), which keeps each string next to its
 * translation. Longer content (components, patterns, tokens) lives in content/*.zh.ts.
 */

export const LANGS = ["en", "zh"] as const;
export type Lang = (typeof LANGS)[number];

export const htmlLang: Record<Lang, string> = { en: "en", zh: "zh-CN" };
export const langLabel: Record<Lang, string> = { en: "English", zh: "简体中文" };
export const langShort: Record<Lang, string> = { en: "EN", zh: "中文" };

export type Tx = <T>(en: T, zh: T) => T;
export const tFor =
  (lang: Lang): Tx =>
  (en, zh) =>
    lang === "zh" ? zh : en;

/** "/zh/components" → "/components". */
export function stripLang(path: string): string {
  if (path === "/zh") return "/";
  if (path.startsWith("/zh/") || path.startsWith("/zh?") || path.startsWith("/zh#")) return path.slice(3) || "/";
  return path;
}

/** Adds the /zh prefix to internal links. External links, hashes and the nor.ma clone pass through. */
export function localizeHref(href: string, lang: Lang): string {
  if (lang === "en" || !href.startsWith("/") || href.startsWith("//") || href.startsWith("/nor-ma") || href.startsWith("/sites/")) return href;
  if (href === "/") return "/zh";
  if (href.startsWith("/#") || href.startsWith("/?")) return `/zh${href.slice(1)}`;
  return `/zh${href}`;
}

/** The same page in the other language. */
export function switchHref(path: string, to: Lang): string {
  return localizeHref(stripLang(path), to);
}

export function formatDay(iso: string, lang: Lang): string {
  const d = new Date(`${iso}T00:00:00`);
  return lang === "zh"
    ? `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
    : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

/** Joins a list as "a, b, and c" or "a、b 和 c". */
export function joinList(items: string[], lang: Lang): string {
  if (items.length <= 1) return items.join("");
  if (lang === "zh") return `${items.slice(0, -1).join("、")}和${items[items.length - 1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}
