import { Suspense } from "react";
import { components } from "@/strata/content/components";
import { tFor, type Lang } from "@/strata/i18n";
import { pageMeta } from "@/strata/meta";
import { Catalog } from "@/strata/site/catalog";
import { Container, PageHero } from "@/strata/site/parts";
import { Skeleton } from "@/strata/ui/display";

export const metaFor = (lang: Lang) =>
  pageMeta(lang, "/components", lang === "zh" ? "组件" : "Components", lang === "zh" ? "按名称、导出名和类别搜索 Molar 组件库的全部组件。" : "Search every Molar component by name, export or category.");

export function ComponentsIndexPage({ lang }: { lang: Lang }) {
  const t = tFor(lang);
  return (
    <>
      <PageHero
        wide
        pill={t(`${components.length} components · @molar/design-system`, `${components.length} 个组件 · @molar/design-system`)}
        muted={t(`${components.length} components.`, `${components.length} 个组件。`)}
        title={t("Find the right one.", "找到合适的那一个。")}
        intro={t(
          "Each component page runs the library’s own demo and shows its full documentation. Search by name, export or category.",
          "每个组件页都运行组件库自己的示例，并展示完整文档。可以按名称、导出名或类别搜索。",
        )}
      />
      <Container wide className="py-12 sm:py-16">
        <Suspense
          fallback={
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3" aria-busy>
              {Array.from({ length: 6 }, (_, i) => (
                <Skeleton key={i} className="h-80" rounded="panel" />
              ))}
            </div>
          }
        >
          <Catalog />
        </Suspense>
      </Container>
    </>
  );
}
