import { notFound } from "next/navigation";
import { componentBySlug, localizeComponent } from "@/strata/content/components";
import { categoryLabel } from "@/strata/content/labels";
import { localizePattern, patternBySlug, patterns } from "@/strata/content/patterns";
import { localizeHref, tFor, type Lang } from "@/strata/i18n";
import { Link } from "@/strata/i18n/link";
import { pageMeta } from "@/strata/meta";
import { readMolarDoc } from "@/strata/site/molar-doc";
import { Container, PageHero, PrimaryLink } from "@/strata/site/parts";
import { PatternStage } from "@/strata/site/pattern-stage";
import { Breadcrumb } from "@/strata/ui/display";
import { Icon } from "@/strata/ui/icons";

export const staticParams = () => patterns.map((p) => ({ slug: p.slug }));

export function metaFor(lang: Lang, slug: string) {
  const raw = patternBySlug(slug);
  if (!raw) return { title: lang === "zh" ? "找不到模式" : "Pattern not found" };
  const p = localizePattern(raw, lang);
  return pageMeta(lang, `/patterns/${slug}`, lang === "zh" ? `${p.name}模式` : `${p.name} pattern`, p.summary);
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-line py-8">
      <h2 className="text-[length:var(--text-h3)] font-semibold tracking-[-0.015em]">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export function PatternDetailPage({ lang, slug }: { lang: Lang; slug: string }) {
  const raw = patternBySlug(slug);
  if (!raw) notFound();
  const p = localizePattern(raw, lang);
  const t = tFor(lang);
  const layoutDoc = raw.recipe ? `/patterns/${slug}#recipe` : null;
  const recipeDoc = raw.recipe ? readMolarDoc("layout", "layouts", lang) : null;

  return (
    <>
      <PageHero
        wide
        breadcrumb={<Breadcrumb items={[{ label: t("Patterns", "模式"), href: localizeHref("/patterns", lang) }, { label: p.name }]} />}
        muted={t(`${p.name}.`, `${p.name}。`)}
        title={p.summary}
        intro={
          raw.source === "common-layout"
            ? t(`Official Common Layout · recipe ${raw.recipe}`, `官方 Common Layout · 配方 ${raw.recipe}`)
            : t("Composed from the library’s playground examples", "按组件库 playground 示例组合")
        }
      >
        <PrimaryLink href={`/guide?pattern=${p.slug}#builder`} icon="sparkle">
          {t("Generate this page", "生成这个页面")}
        </PrimaryLink>
      </PageHero>
      <section aria-label={t("Live page", "真实页面")} className="px-3 sm:px-4">
        <div className="mx-auto max-w-[1600px]">
          <PatternStage slug={p.slug} title={p.name} />
        </div>
      </section>
      <Container wide className="py-10 sm:py-14">
        <div className="grid gap-x-14 lg:grid-cols-2">
          <div>
            <Block title={t("When to use it", "适用场景")}>
              <ul className="flex flex-col gap-2 text-[0.9375rem]">
                {p.scenarios.map((s) => (
                  <li key={s} className="flex gap-2.5">
                    <Icon name="arrow-right" size={15} className="mt-1 shrink-0 text-fg-3" />
                    {s}
                  </li>
                ))}
              </ul>
            </Block>
            <Block title={t("Interactions in the live page", "真实页面里的交互")}>
              <ul className="flex flex-col gap-2 text-[0.9375rem]">
                {p.interactions.map((s) => (
                  <li key={s} className="flex gap-2.5">
                    <Icon name="check" size={15} className="mt-1 shrink-0 text-success" />
                    {s}
                  </li>
                ))}
              </ul>
            </Block>
            <Block title={t("Layout", "布局")}>
              <ul className="flex flex-col gap-2 text-[0.9375rem]">
                {p.layout.map((r) => (
                  <li key={r} className="flex gap-2.5">
                    <Icon name="grid" size={15} className="mt-1 shrink-0 text-fg-3" />
                    {r}
                  </li>
                ))}
              </ul>
              {layoutDoc && (
                <a href="#recipe" className="mt-4 inline-block text-[0.875rem] font-medium underline underline-offset-4">
                  {t("Read the recipe", "查看布局配方")}
                </a>
              )}
            </Block>
          </div>
          <div>
            <Block title={t("Components in this pattern", "这个模式使用的组件")}>
              <ul className="divide-y divide-line rounded-2xl border border-line">
                {p.components.map((s) => {
                  const rawC = componentBySlug(s);
                  if (!rawC) return null;
                  const c = localizeComponent(rawC, lang);
                  return (
                    <li key={s}>
                      <Link href={`/components/${c.slug}`} className="group flex items-center justify-between gap-3 px-4 py-3 hover:bg-subtle">
                        <span>
                          <span className="text-[0.9375rem] font-medium">{c.name}</span>
                          {lang === "zh" && <span className="ml-1.5 text-[0.875rem] text-fg-2">{c.nameZh}</span>}
                          <span className="ml-2 text-[0.8125rem] text-fg-3">{categoryLabel(c.category, lang)}</span>
                        </span>
                        <Icon name="arrow-right" size={14} className="text-fg-3 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Block>
          </div>
        </div>

        {recipeDoc && (
          <section id="recipe" aria-labelledby="recipe-title" className="mt-6 scroll-mt-24 border-t border-line pt-10">
            <h2 id="recipe-title" className="text-[length:var(--text-h3)] font-semibold tracking-[-0.015em]">
              {t("Common Layout recipes", "Common Layout 布局配方")}
            </h2>
            <p className="mt-2 text-[0.9375rem] text-fg-2">
              {t(`The library’s layout rules for all four layouts. This page is recipe “${raw.recipe}”.`, `组件库为四个布局写的规则，本页对应配方「${raw.recipe}」。`)}
            </p>
            <article className="molar-doc mt-8 rounded-[28px] border border-line p-6 sm:p-10" dangerouslySetInnerHTML={{ __html: recipeDoc.html }} />
          </section>
        )}

        <section className="mt-10 flex flex-col gap-5 rounded-[28px] bg-coal p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <div>
            <h2 className="text-[length:var(--text-h3)] font-semibold">{t(`Generate a ${p.nameEn.toLowerCase()} page`, `生成一个「${p.name}」页面`)}</h2>
            <p className="mt-1 max-w-[52ch] text-[0.9375rem] text-white/70">
              {t("The request builder starts from this pattern. Add your own business details, or attach a screenshot.", "需求构建器会以这个模式为起点。补上你的业务细节，或附上截图。")}
            </p>
          </div>
          <PrimaryLink href={`/guide?pattern=${p.slug}#builder`} icon="sparkle" tone="paper">
            {t("Generate this page", "生成这个页面")}
          </PrimaryLink>
        </section>
      </Container>
    </>
  );
}
