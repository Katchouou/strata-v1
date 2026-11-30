import { notFound } from "next/navigation";
import { componentBySlug, components, displayName, importLine, localizeComponent, STAGE_SLUGS } from "@/strata/content/components";
import { categoryLabel } from "@/strata/content/labels";
import { localizePattern, patterns } from "@/strata/content/patterns";
import { localizeHref, tFor, type Lang } from "@/strata/i18n";
import { Link } from "@/strata/i18n/link";
import { pageMeta } from "@/strata/meta";
import { installCommand } from "@/strata/config";
import { CodeBlock, CommandLine, CopyButton } from "@/strata/site/code-block";
import { MolarPreviewStage } from "@/strata/site/molar-stage";
import { MOLAR_REPO, readMolarDoc } from "@/strata/site/molar-doc";
import { MolarDemo, MolarToaster } from "@/strata/site/molar-demo";
import { ComponentMeta, Container, PageHero, PrimaryLink, SecondaryLink } from "@/strata/site/parts";
import { Alert, Breadcrumb } from "@/strata/ui/display";
import { Icon } from "@/strata/ui/icons";

export const staticParams = () => components.map((c) => ({ slug: c.slug }));

export function metaFor(lang: Lang, slug: string) {
  const raw = componentBySlug(slug);
  if (!raw) return { title: lang === "zh" ? "找不到组件" : "Component not found" };
  return pageMeta(lang, `/components/${slug}`, displayName(raw, lang), localizeComponent(raw, lang).description);
}

function Section({ id, title, children, intro }: { id: string; title: string; children: React.ReactNode; intro?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 border-t border-line py-10 first:border-t-0 first:pt-0">
      <h2 id={`${id}-title`} className="text-[length:var(--text-h3)] font-semibold tracking-[-0.015em]">
        {title}
      </h2>
      {intro && <p className="mt-2 max-w-[60ch] text-[0.9375rem] text-fg-2">{intro}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function ComponentDetailPage({ lang, slug }: { lang: Lang; slug: string }) {
  const raw = componentBySlug(slug);
  if (!raw) notFound();
  const c = localizeComponent(raw, lang);
  const t = tFor(lang);
  const name = displayName(raw, lang);
  const doc = readMolarDoc("component", slug, lang);
  const related = patterns.filter((p) => p.components.includes(slug)).map((p) => localizePattern(p, lang));
  const sourceUrl = `${MOLAR_REPO}/src/components/${slug}`;

  const hasStage = STAGE_SLUGS.includes(slug);
  const toc: [string, string][] = [
    ...(hasStage ? [["preview", t("Live preview", "实时预览")] as [string, string]] : []),
    ["installation", t("Installation", "安装")],
    ["demo", t("All variants", "全部变体")],
    ...(doc?.headings.map((h) => [h.id, h.text] as [string, string]) ?? []),
    ...(related.length ? [["related", t("Related patterns", "相关模式")] as [string, string]] : []),
  ];

  return (
    <>
      <PageHero
        wide
        breadcrumb={
          <Breadcrumb
            items={[
              { label: t("Components", "组件"), href: localizeHref("/components", lang) },
              { label: categoryLabel(c.category, lang), href: localizeHref(`/components?category=${encodeURIComponent(c.category)}`, lang) },
              { label: name },
            ]}
          />
        }
        muted={t(`${c.name}.`, `${name}。`)}
        title={c.description}
      >
        <div className="flex flex-col gap-6">
          <ComponentMeta entry={raw} />
          <div className="flex flex-wrap gap-2">
            <CopyButton text={importLine(raw)} label={t("Copy import", "复制引入代码")} what={t("Import", "引入代码")} variant="solid" className="h-10 px-4 text-[0.875rem]" />
            <SecondaryLink href={sourceUrl} external icon="github" className="h-10 px-4 text-[0.875rem] font-medium">
              {t("View source", "查看源码")}
            </SecondaryLink>
          </div>
        </div>
      </PageHero>

      <MolarToaster />

      <Container wide className="py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_12rem] lg:gap-14">
          <div className="min-w-0">
            {hasStage && (
              <Section id="preview" title={t("Live preview", "实时预览")} intro={t("Switch variants and states; the component below is the real Molar component.", "切换变体和状态，下方就是真实的 Molar 组件。")}>
                <MolarPreviewStage slug={slug} />
              </Section>
            )}
            <Section id="installation" title={t("Installation", "安装")} intro={t("The Skill installs the library with the rest of the kit. In an app, import from the public entry.", "Skill 会连同整个测试包一起装好组件库。在应用里从公开入口引入。")}>
              <div className="flex flex-col gap-3">
                <CommandLine command={installCommand} />
                <CodeBlock code={importLine(raw)} title="import" what={t("Import", "引入代码")} />
              </div>
            </Section>
            <Section id="demo" title={t("All variants", "全部变体")} intro={t("The library’s own playground demo, live.", "组件库自带的 playground 示例，可直接操作。")}>
              <MolarDemo demo={raw.demo} lang={lang} />
            </Section>
            {doc ? (
              <div className="border-t border-line pt-10">
                {lang === "en" && !doc.translated && (
                  <div className="mb-8">
                    <Alert tone="info" title="English translation pending">
                      This page shows the library’s Chinese documentation until the translation is added.
                    </Alert>
                  </div>
                )}
                <article className="molar-doc" dangerouslySetInnerHTML={{ __html: doc.html }} />
                <p className="mt-8 text-[0.8125rem] text-fg-3">
                  {t("Source: ", "来源：")}
                  <a href={`${MOLAR_REPO}/${doc.source.replace(/^vendor\/molar-design\//, "")}`} target="_blank" rel="noreferrer" className="font-mono underline underline-offset-4 hover:text-fg">
                    {doc.source.replace(/^vendor\/molar-design\//, "")}
                  </a>
                  {lang === "en" && doc.translated && t(" (translated)", "")}
                </p>
              </div>
            ) : null}

            {related.length > 0 && (
              <section id="related" aria-labelledby="related-title" className="mt-10 scroll-mt-24 border-t border-line pt-10">
                <h2 id="related-title" className="text-[length:var(--text-h3)] font-semibold tracking-[-0.015em]">
                  {t("Related patterns", "相关模式")}
                </h2>
                <p className="mt-2 text-[0.9375rem] text-fg-2">{t(`Pages that use ${c.name}.`, `使用 ${name} 的页面。`)}</p>
                <ul className="mt-5 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                  {related.map((p) => (
                    <li key={p.slug} className="bg-bg">
                      <Link href={`/patterns/${p.slug}`} className="group flex h-full items-start justify-between gap-3 p-4 hover:bg-subtle">
                        <span>
                          <span className="block text-[0.9375rem] font-semibold">{p.name}</span>
                          <span className="mt-1 block text-[0.8125rem] text-fg-2">{p.summary}</span>
                        </span>
                        <Icon name="arrow-right" size={15} className="mt-1 shrink-0 text-fg-3 transition-transform group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section aria-labelledby="generate-title" className="mt-12 flex flex-col gap-5 rounded-[28px] bg-coal p-7 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
              <div>
                <h2 id="generate-title" className="text-[length:var(--text-h3)] font-semibold">
                  {t(`Generate a page with ${c.name}`, `用 ${name} 生成页面`)}
                </h2>
                <p className="mt-1 max-w-[48ch] text-[0.9375rem] text-white/70">
                  {t("Install the Strata UI Skill, then describe the page or send a screenshot. The Skill picks Molar components from these docs.", "安装 Strata UI Skill，然后描述页面或发一张截图。Skill 会按这些文档挑选 Molar 组件。")}
                </p>
              </div>
              <PrimaryLink href="/guide#install" icon="sparkle" tone="paper">
                {t("Get the Skill", "获取 Skill")}
              </PrimaryLink>
            </section>
          </div>

          <nav aria-label={t("On this page", "本页目录")} className="hidden lg:block">
            <div className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
              <p className="text-[0.8125rem] font-medium">{t("On this page", "本页目录")}</p>
              <ul className="mt-3 flex flex-col gap-1.5 border-l border-line">
                {toc.map(([id, label]) => (
                  <li key={id}>
                    <a href={`#${id}`} className="-ml-px block border-l border-transparent pl-3 text-[0.8125rem] text-fg-2 hover:border-fg hover:text-fg">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </Container>
    </>
  );
}
