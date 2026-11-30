import { tFor, type Lang } from "@/strata/i18n";
import { PageHero, PrimaryLink, SecondaryLink } from "@/strata/site/parts";

export function NotFoundPage({ lang }: { lang: Lang }) {
  const t = tFor(lang);
  return (
    <div className="pb-16">
      <PageHero
        pill="404"
        muted={t("Not in the library.", "组件库里没有这个页面。")}
        title={t("This page doesn’t exist.", "这个页面不存在。")}
        intro={t("The link may be old, or the component may have been renamed. Search with ⌘K or start from the catalog.", "链接可能已失效，或者组件改了名字。可以按 ⌘K 搜索，或者从组件目录开始。")}
      >
        <div className="flex flex-wrap gap-3">
          <PrimaryLink href="/components">{t("Browse components", "浏览组件")}</PrimaryLink>
          <SecondaryLink href="/">{t("Home", "首页")}</SecondaryLink>
        </div>
      </PageHero>
    </div>
  );
}
