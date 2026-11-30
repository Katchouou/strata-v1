import fs from "node:fs";
import path from "node:path";
import { Marked } from "marked";
import { localizeHref, type Lang } from "../i18n";

/**
 * Reads a component's documentation and renders it to HTML at build time.
 * Chinese is the library's own index.md; English is the translation kept in
 * src/strata/molar/docs/en/. When a translation is missing the Chinese file is used.
 */

const ROOT = process.cwd();
export const MOLAR_REPO = "https://github.com/Katchouou/molar-design-system/blob/feat/react-components";

export type DocHeading = { id: string; text: string };
export type MolarDocument = { html: string; headings: DocHeading[]; source: string; translated: boolean };

function sourceFile(kind: "component" | "layout", slug: string, lang: Lang) {
  const zh = kind === "component" ? `vendor/molar-design/src/components/${slug}/index.md` : `vendor/molar-design/references/common-layout/${slug}.md`;
  if (lang === "en") {
    const en = `src/strata/molar/docs/en/${slug}.md`;
    if (fs.existsSync(path.join(ROOT, en))) return { file: en, zhFile: zh, translated: true };
  }
  return { file: zh, zhFile: zh, translated: lang === "zh" };
}

const slugify = (text: string, used: Map<string, number>) => {
  const base =
    text
      .toLowerCase()
      .replace(/<[^>]+>/g, "")
      .replace(/[`*_~]/g, "")
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "") || "section";
  const n = used.get(base) ?? 0;
  used.set(base, n + 1);
  return n ? `${base}-${n}` : base;
};

/** Links between component docs stay on the site; other repository paths go to GitHub. */
function resolveLink(href: string, docDir: string, lang: Lang) {
  if (/^(https?:|mailto:|#)/.test(href)) return { href, external: /^https?:/.test(href) };
  const comp = href.match(/^\.\.\/([a-z]+)\/index\.md(#.*)?$/);
  if (comp) return { href: localizeHref(`/components/${comp[1]}${comp[2] ?? ""}`, lang), external: false };
  const repoPath = path.posix.normalize(path.posix.join(docDir, href));
  return { href: `${MOLAR_REPO}/${repoPath}`, external: true };
}

const decode = (s: string) => s.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function readMolarDoc(kind: "component" | "layout", slug: string, lang: Lang): MolarDocument | null {
  const { file, zhFile, translated } = sourceFile(kind, slug, lang);
  const abs = path.join(ROOT, file);
  if (!fs.existsSync(abs)) return null;
  // Repository-relative folder of the original doc, for resolving its relative links.
  const docDir = path.posix.dirname(zhFile.replace(/^vendor\/molar-design\//, ""));
  const markdown = fs.readFileSync(abs, "utf8").replace(/^---\n[\s\S]*?\n---\n/, "");

  const headings: DocHeading[] = [];
  const used = new Map<string, number>();
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const text = this.parser.parseInline(tokens);
        if (depth === 1) return "";
        const id = slugify(text, used);
        if (depth === 2) headings.push({ id, text: decode(text.replace(/<[^>]+>/g, "")) });
        return `<h${depth} id="${id}"><a href="#${id}" class="molar-doc__anchor">${text}</a></h${depth}>\n`;
      },
      link({ href, title, tokens }) {
        const text = this.parser.parseInline(tokens);
        const r = resolveLink(href, docDir, lang);
        const attrs = r.external ? ' target="_blank" rel="noreferrer"' : "";
        return `<a href="${escape(r.href)}"${title ? ` title="${escape(title)}"` : ""}${attrs}>${text}</a>`;
      },
      table(token) {
        const head = token.header.map((cell) => `<th>${this.parser.parseInline(cell.tokens)}</th>`).join("");
        const body = token.rows.map((row) => `<tr>${row.map((cell) => `<td>${this.parser.parseInline(cell.tokens)}</td>`).join("")}</tr>`).join("");
        return `<div class="molar-doc__table"><table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>\n`;
      },
      code({ text, lang: codeLang }) {
        return `<pre class="molar-doc__code"><code data-lang="${escape(codeLang ?? "")}">${escape(text)}</code></pre>\n`;
      },
    },
  });
  const html = marked.parse(markdown, { async: false });
  return { html, headings, source: zhFile, translated };
}
