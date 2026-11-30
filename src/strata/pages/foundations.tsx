import { borders, layout, motion, radii, readColorTokens, spacing, typeScale } from "@/strata/content/foundations";
import { tFor, type Lang } from "@/strata/i18n";
import { pageMeta } from "@/strata/meta";
import { CopyButton } from "@/strata/site/code-block";
import { IconGallery } from "@/strata/site/icon-gallery";
import { MOLAR_REPO } from "@/strata/site/molar-doc";
import { Container, PageHero } from "@/strata/site/parts";

export const metaFor = (lang: Lang) =>
  pageMeta(
    lang,
    "/foundations",
    lang === "zh" ? "基础" : "Foundations",
    lang === "zh" ? "Molar 组件库的颜色 token、字体、圆角、布局尺寸、图标和使用规则。" : "Color tokens, type, radius, layout measurements, icons and usage rules of the Molar component library.",
  );

/** WCAG contrast ratio of an opaque hex color against Molar's page background #0B0D0E. */
function contrastOnBg(hex: string) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return null;
  const lum = (h: string) => {
    const n = parseInt(h.slice(1), 16);
    const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [hi, lo] = [lum(hex), lum("#0B0D0E")].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function Block({ id, title, intro, children }: { id: string; title: string; intro: React.ReactNode; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 border-t border-line py-14 first:border-t-0 first:pt-0">
      <div className="grid gap-8 lg:grid-cols-[16rem_1fr] lg:gap-12">
        <div>
          <h2 id={`${id}-title`} className="text-[length:var(--text-h3)] font-semibold tracking-[-0.015em]">
            {title}
          </h2>
          <p className="mt-2 text-[0.875rem] leading-relaxed text-fg-2">{intro}</p>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export function FoundationsPage({ lang }: { lang: Lang }) {
  const t = tFor(lang);
  const groups = readColorTokens();
  const sections = [
    ["color", t("Color", "颜色")],
    ["typography", t("Typography", "字体排版")],
    ["spacing", t("Spacing", "间距")],
    ["radius", t("Radius and elevation", "圆角与层级")],
    ["border", t("Border", "边框")],
    ["motion", t("Motion", "动效")],
    ["layout", t("Layout", "布局尺寸")],
    ["icons", t("Icons", "图标")],
    ["rules", t("Usage rules", "使用规则")],
  ];
  const cell = "px-4 py-3";

  return (
    <>
      <PageHero
        wide
        pill={t("Foundations · Molar dark theme", "基础 · Molar 深色主题")}
        muted={t("Foundations.", "基础规范。")}
        title={t("The values every Molar component is built on.", "每个 Molar 组件都建立在这些值上。")}
        intro={t(
          "Color tokens come straight from the library’s tokens.css, an export of the team’s Figma variables. Components only reference the semantic System layer.",
          "颜色 token 直接取自组件库的 tokens.css，它由团队的 Figma 变量导出。组件只引用语义化的 System 层。",
        )}
      >
        <nav aria-label={t("Foundations sections", "基础规范目录")} className="flex flex-wrap gap-1.5">
          {sections.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="rounded-full border border-line bg-bg px-3.5 py-1.5 text-[0.8125rem] font-medium text-fg-2 transition-colors hover:border-fg/30 hover:text-fg">
              {label}
            </a>
          ))}
        </nav>
      </PageHero>
      <Container wide className="py-12 sm:py-16">
        <Block
          id="color"
          title={t("Color tokens", "颜色 token")}
          intro={
            <>
              {t("Read at build time from ", "构建时读取自 ")}
              <a href={`${MOLAR_REPO}/src/styles/tokens.css`} target="_blank" rel="noreferrer" className="font-mono underline underline-offset-4">
                src/styles/tokens.css
              </a>
              {t(". Contrast is measured against the page background #0B0D0E.", "。对比度按页面背景 #0B0D0E 计算。")}
            </>
          }
        >
          <div className="flex flex-col gap-8">
            {groups.map((g) => (
              <div key={g.id}>
                <h3 className="text-[0.9375rem] font-semibold">{t(g.en, g.zh)}</h3>
                <div className="mt-3 overflow-x-auto rounded-2xl border border-line">
                  <table className="w-full min-w-[34rem] text-left text-[0.8125rem]">
                    <tbody>
                      {g.tokens.map((tok) => {
                        const ratio = contrastOnBg(tok.value);
                        return (
                          <tr key={tok.name} className="border-t border-line first:border-t-0">
                            <td className={cell}>
                              <span className="flex items-center gap-1">
                                <code className="font-mono font-medium">{tok.name}</code>
                                <CopyButton text={`var(${tok.name})`} label="" what="Token" className="h-6 px-1.5" />
                              </span>
                            </td>
                            <td className={`${cell} w-[14rem]`}>
                              <span className="flex items-center gap-2.5">
                                <span className="relative size-7 shrink-0 overflow-hidden rounded-full border border-line bg-[#0b0d0e]">
                                  <span className="absolute inset-0" style={{ background: tok.value }} />
                                </span>
                                <code className="font-mono text-[0.75rem] text-fg-2">{tok.value}</code>
                              </span>
                            </td>
                            <td className={`${cell} nums w-[6rem] text-right font-mono text-[0.75rem] text-fg-3`}>{ratio ? `${ratio.toFixed(1)}:1` : "—"}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </Block>

        <Block id="typography" title={t("Typography", "字体排版")} intro={t("Inter for Latin and numerals, PingFang SC for Chinese. Weights 400 / 500 / 600. Counts are uses in the component CSS.", "拉丁字母和数字用 Inter，中文用 PingFang SC。字重 400 / 500 / 600。数量为组件 CSS 中的使用次数。")}>
          <div className="molar-scope overflow-hidden rounded-2xl border border-line">
            {typeScale.map((ty) => {
              const px = parseInt(ty.size, 10);
              return (
                <div key={ty.size} className="grid gap-2 border-t border-[#242628] p-5 first:border-t-0 sm:grid-cols-[7rem_1fr] sm:items-baseline">
                  <code className="font-mono text-[11px] text-[#8894ae]">
                    {ty.size} · {ty.weight}
                  </code>
                  <div>
                    <p style={{ fontSize: px, fontWeight: Number(ty.weight), lineHeight: 1.5, color: "#f2f2f2" }}>任务中心 Task center 12,840</p>
                    <p className="mt-1 text-[12px] text-[#8894ae]">{t(ty.en, ty.zh)}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Block>

        <Block id="spacing" title={t("Spacing", "间距")} intro={t("Gap values by how often the component CSS uses them. Page-level spacing follows the layout measurements below.", "按组件 CSS 中的使用次数排列。页面级间距见下方的布局尺寸。")}>
          <ul className="molar-scope overflow-hidden rounded-2xl border border-line">
            {spacing.map((sp) => (
              <li key={sp.px} className="grid grid-cols-[4rem_1fr] items-center gap-4 border-t border-[#242628] px-5 py-3 first:border-t-0 sm:grid-cols-[4rem_10rem_1fr]">
                <code className="font-mono text-[12px] text-[#f2f2f2]">{sp.px}px</code>
                <span className="hidden h-3 rounded-sm bg-[#006aff]/70 sm:block" style={{ width: sp.px * 4 }} />
                <span className="text-[12px] text-[#8894ae]">
                  {t(sp.en, sp.zh)} · {t(`${sp.uses} uses`, `${sp.uses} 处`)}
                </span>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="radius" title={t("Radius and elevation", "圆角与层级")} intro={t("Radius values by frequency in the component CSS. Floating layers use one shadow; focus is a 2px ring in brand-stroke-focus.", "按组件 CSS 中的使用频率排列。浮层只用一种阴影；焦点是 2px 的 brand-stroke-focus 光圈。")}>
          <ul className="molar-scope grid gap-px overflow-hidden rounded-2xl border border-line bg-[#242628] sm:grid-cols-3">
            {radii.map((r) => (
              <li key={r.px} className="flex flex-col gap-3 bg-[#0b0d0e] p-5">
                <span className="size-14 border border-[#5c5c63] bg-[#17191a]" style={{ borderRadius: Math.min(r.px, 28) }} />
                <code className="font-mono text-[12px] text-[#f2f2f2]">{r.px === 999 ? "999px" : `${r.px}px`}</code>
                <span className="text-[12px] text-[#8894ae]">{t(r.en, r.zh)}</span>
              </li>
            ))}
          </ul>
          <div className="molar-scope mt-4 grid gap-px overflow-hidden rounded-2xl border border-line bg-[#242628] sm:grid-cols-2">
            <div className="flex items-center gap-4 bg-[#0b0d0e] p-5">
              <span className="h-10 w-24 rounded-lg bg-[#2d3036]" style={{ boxShadow: "0 8px 8.3px rgba(16,17,18,0.22)" }} />
              <code className="font-mono text-[11px] text-[#aaaaaa]">0 8px 8.3px rgba(16,17,18,.22)</code>
            </div>
            <div className="flex items-center gap-4 bg-[#0b0d0e] p-5">
              <span className="h-10 w-24 rounded-lg border border-[#51a2ff] bg-[#17191a]" style={{ boxShadow: "0 0 0 2px var(--system-brand-stroke-focus)" }} />
              <code className="font-mono text-[11px] text-[#aaaaaa]">0 0 0 2px var(--system-brand-stroke-focus)</code>
            </div>
          </div>
        </Block>

        <Block id="border" title={t("Border", "边框")} intro={t("Every border is 1px. Focus is a ring, not a thicker border.", "所有边框都是 1px。焦点用光圈表示，不加粗边框。")}>
          <ul className="molar-scope grid gap-px overflow-hidden rounded-2xl border border-line bg-[#242628] sm:grid-cols-3">
            {borders.map((b) => (
              <li key={b.token} className="flex flex-col gap-3 bg-[#0b0d0e] p-5">
                <span className="h-12 rounded-lg bg-[#17191a]" style={b.token.includes("focus") ? { boxShadow: `0 0 0 2px var(${b.token})`, border: "1px solid #51a2ff" } : { border: `1px solid var(${b.token})` }} />
                <code className="break-all font-mono text-[11px] text-[#f2f2f2]">{b.token}</code>
                <span className="text-[12px] text-[#8894ae]">
                  {t(b.en, b.zh)} · {t(`${b.uses} uses`, `${b.uses} 处`)}
                </span>
              </li>
            ))}
          </ul>
        </Block>

        <Block id="motion" title={t("Motion", "动效")} intro={t("Short and quiet. Durations by how often the component CSS uses them.", "短而克制。按组件 CSS 中的使用次数排列。")}>
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[30rem] text-left text-[0.875rem]">
              <tbody>
                {motion.map((m) => (
                  <tr key={m.name} className="border-t border-line first:border-t-0">
                    <td className={`${cell} font-mono text-[0.8125rem]`}>{m.name}</td>
                    <td className={`${cell} text-fg-2`}>{t(m.en, m.zh)}</td>
                    <td className={`${cell} nums text-right font-mono text-[0.75rem] text-fg-3`}>{m.uses ? m.uses : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Block>

        <Block id="layout" title={t("Layout measurements", "布局尺寸")} intro={t("Measured from the Figma Common Layout frames. The Patterns section shows the four layouts built with these values.", "从 Figma 的 Common Layout 画板实测。模式页里的四个真实布局按这些值搭建。")}>
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[30rem] text-left text-[0.875rem]">
              <tbody>
                {layout.map((l) => (
                  <tr key={l.name} className="border-t border-line first:border-t-0">
                    <td className={`${cell} font-medium`}>{l.name}</td>
                    <td className={`${cell} nums font-mono text-[0.8125rem]`}>{l.value}</td>
                    <td className={`${cell} text-fg-2`}>{t(l.en, l.zh)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Block>

        <Block id="icons" title={t("Icons", "图标")} intro={t("Every icon the library exports. Reuse the same export for the same meaning; add Heroicons Outline only when nothing fits.", "组件库导出的全部图标。同一含义复用同一个导出；确实没有合适的才补充 Heroicons Outline。")}>
          <IconGallery />
        </Block>

        <Block id="rules" title={t("Usage rules", "使用规则")} intro={t("From the library’s usage contract (COMPONENT_USAGE.md) and icon policy.", "摘自组件库的调用契约（COMPONENT_USAGE.md）和图标规则。")}>
          <ul className="flex flex-col gap-3 text-[0.9375rem]">
            {[
              t("Call an existing composite component before building from parts; don’t redraw borders, font sizes or states of existing controls.", "优先调用已有的组合组件；不要重绘已有控件的边框、字号和状态。"),
              t("Use the semantic System tokens; never restyle components through .m-* descendant selectors.", "使用语义化的 System token；不要用 .m-* 后代选择器覆盖组件样式。"),
              t("Form errors follow the approved split: persistent hint, stroke only, or Tooltip. Don’t add an error line under every field by default.", "表单错误按已批准的方式分流：常驻提示、仅描边或 Tooltip，不默认在字段下方追加错误行。"),
              t("Wire every callback to page state. A visible control without behaviour is a defect.", "每个回调都要接到页面状态。只有外观没有行为的控件算缺陷。"),
              t("Build at 1440 × 900 first, using the measured shell: margin 20, header 52, gap 12, navigation 162.", "先按 1440 × 900 搭建，使用实测外壳：边距 20、顶栏 52、间距 12、导航 162。"),
            ].map((rule) => (
              <li key={rule} className="flex gap-3">
                <span aria-hidden className="mt-[0.55rem] size-1.5 shrink-0 rounded-full bg-fg" />
                {rule}
              </li>
            ))}
          </ul>
        </Block>
      </Container>
    </>
  );
}
