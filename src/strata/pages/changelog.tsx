import { changeText, changeTypeLabel, releases, releaseTitle } from "@/strata/content/changelog";
import { componentBySlug, displayName } from "@/strata/content/components";
import { formatDay, tFor, type Lang } from "@/strata/i18n";
import { Link } from "@/strata/i18n/link";
import { pageMeta } from "@/strata/meta";
import { CodeBlock } from "@/strata/site/code-block";
import { Container, PageHero } from "@/strata/site/parts";
import { Badge, type BadgeTone } from "@/strata/ui/display";

export const metaFor = (lang: Lang) =>
  pageMeta(lang, "/changelog", lang === "zh" ? "更新日志" : "Changelog", lang === "zh" ? "Strata UI Skill 和 Molar 组件库的发布记录。" : "Releases of the Strata UI Skill and the Molar component library.");

const tone: Record<string, BadgeTone> = { added: "success", improved: "accent", fixed: "neutral", deprecated: "warning", breaking: "danger" };

export function ChangelogPage({ lang }: { lang: Lang }) {
  const t = tFor(lang);
  return (
    <>
      <PageHero
        pill={t(`Latest · ${releases[0].version}`, `最新 · ${releases[0].version}`)}
        muted={t("Changelog.", "更新日志。")}
        title={t("What changed in the Skill and the library.", "Skill 和组件库改了什么。")}
        intro={t("Installer and kit releases, then the page-generation Skill’s own versions. Component changes link to the component.", "先是安装器和测试包的版本，然后是页面生成 Skill 自己的版本。涉及组件的改动会链接到该组件。")}
      />
      <Container className="py-12 sm:py-16">
        <ol>
          {releases.map((r) => (
            <li key={r.version} id={r.migration ? "migration" : `v${r.version}`} className="grid scroll-mt-24 gap-4 border-t border-line py-10 first:border-t-0 first:pt-0 md:grid-cols-[11rem_1fr] md:gap-10">
              <div>
                <p className="nums font-mono text-[1rem] font-semibold">{r.version}</p>
                {r.date && (
                  <p className="mt-1 text-[0.8125rem] text-fg-2">
                    <time dateTime={r.date}>{formatDay(r.date, lang)}</time>
                  </p>
                )}
              </div>
              <div className="min-w-0">
                <h2 className="text-[length:var(--text-h3)] font-semibold tracking-[-0.015em]">{releaseTitle(r, lang)}</h2>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {r.changes.map((c) => {
                    const comp = c.component ? componentBySlug(c.component) : undefined;
                    return (
                      <li key={c.text} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[0.9375rem]">
                        <Badge tone={tone[c.type]} className="w-[5.75rem] justify-center capitalize">
                          {changeTypeLabel(c.type, lang)}
                        </Badge>
                        <span className="min-w-0 flex-1">
                          {changeText(c, lang)}
                          {comp && (
                            <>
                              {" "}
                              <Link href={`/components/${comp.slug}`} className="text-fg-2 underline underline-offset-4 hover:text-fg">
                                {displayName(comp, lang)}
                              </Link>
                            </>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                {r.migration && (
                  <div className="mt-6">
                    <h3 className="mb-3 text-[0.9375rem] font-semibold">{t("Migration from 1.x", "从 1.x 迁移")}</h3>
                    <CodeBlock code={r.migration} title="migration.tsx" what={t("Migration example", "迁移示例")} />
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </>
  );
}
