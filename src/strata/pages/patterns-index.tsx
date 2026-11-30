import { patterns } from "@/strata/content/patterns";
import { tFor, type Lang } from "@/strata/i18n";
import { pageMeta } from "@/strata/meta";
import { PatternCard } from "@/strata/site/cards";
import { Container, PageHero } from "@/strata/site/parts";
import { Reveal } from "@/strata/site/reveal";

export const metaFor = (lang: Lang) =>
  pageMeta(
    lang,
    "/patterns",
    lang === "zh" ? "模式" : "Patterns",
    lang === "zh" ? "只用 Molar 组件搭建的真实页面，包括组件库官方的四个 Common Layout。" : "Live pages built only from Molar components, including the library’s four official Common Layouts.",
  );

export function PatternsIndexPage({ lang }: { lang: Lang }) {
  const t = tFor(lang);
  return (
    <>
      <PageHero
        pill={t(`${patterns.length} patterns`, `${patterns.length} 个模式`)}
        muted={t("Patterns.", "页面模式。")}
        title={t("Pages you build again and again.", "那些反复要做的页面。")}
        intro={t(
          "Each one is a live 1440 × 900 page built only from Molar components. The first four are the library’s official Common Layouts; the tool pages are composed from the library’s own in-tool and tool-editor examples.",
          "每个模式都是只用 Molar 组件搭建的 1440 × 900 真实页面。前四个是组件库官方的 Common Layout，工具相关页面按组件库自带的工具内和工具编辑示例组合。",
        )}
      />
      <Container className="py-12 sm:py-16">
        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {patterns.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 80}>
              <PatternCard pattern={p} />
            </Reveal>
          ))}
        </div>
      </Container>
    </>
  );
}
