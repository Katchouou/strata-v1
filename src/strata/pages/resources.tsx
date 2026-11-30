import { site } from "@/strata/config";
import { releases } from "@/strata/content/changelog";
import { formatDay, tFor, type Lang } from "@/strata/i18n";
import { Link } from "@/strata/i18n/link";
import { pageMeta } from "@/strata/meta";
import { Container, PageHero } from "@/strata/site/parts";
import { Icon, type IconName } from "@/strata/ui/icons";

export const metaFor = (lang: Lang) =>
  pageMeta(
    lang,
    "/resources",
    lang === "zh" ? "资源" : "Resources",
    lang === "zh" ? "Strata UI Skill 与 Molar 组件库的仓库、下载、更新日志和支持方式。" : "Repositories, downloads, changelog and support for the Strata UI Skill and the Molar component library.",
  );

export function ResourcesPage({ lang }: { lang: Lang }) {
  const t = tFor(lang);
  const latest = releases[0];
  const tools: { title: string; body: string; href: string; icon: IconName; external?: boolean; cta: string }[] = [
    { title: "strata-ui-skill", body: t("Installer, page-generation Skill and the packaged kit.", "安装器、页面生成 Skill 和打包好的测试包。"), href: site.github, icon: "github", external: true, cta: t("View on GitHub", "在 GitHub 上查看") },
    { title: t("Molar library", "Molar 组件库"), body: t(`${site.packageName}: React source, docs and playground (branch feat/react-components).`, `${site.packageName}：React 源码、文档和 playground（feat/react-components 分支）。`), href: site.libraryRepo, icon: "code", external: true, cta: t("View on GitHub", "在 GitHub 上查看") },
    { title: t("ZIP package", "ZIP 包"), body: t("The same kit the installer uses, for models that read files.", "与安装器一致的完整包，发给能读文件的模型。"), href: site.zip, icon: "package", external: true, cta: t("Download", "下载") },
    {
      title: t("Changelog", "更新日志"),
      body: t(`Latest: ${latest.version}${latest.date ? `, ${formatDay(latest.date, lang)}` : ""}.`, `最新版本：${latest.version}${latest.date ? `，${formatDay(latest.date, lang)}` : ""}。`),
      href: "/changelog",
      icon: "layers",
      cta: t("Read the changelog", "查看更新日志"),
    },
  ];
  const ext = (href: string, label: string) => (
    <a className="underline underline-offset-4" href={href} target="_blank" rel="noreferrer">
      {label}
    </a>
  );

  return (
    <>
      <PageHero
        pill={t("Resources", "资源")}
        muted={t("Resources.", "资源。")}
        title={t("Everything around the library.", "组件库之外的一切。")}
        intro={t("Repositories, the ZIP package, release notes and where to get help.", "仓库、ZIP 包、版本说明，以及去哪里求助。")}
      />
      <Container className="py-12 sm:py-16">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((tool) => {
            const inner = (
              <>
                <Icon name={tool.icon} size={22} />
                <span className="mt-6 block text-[1rem] font-semibold">{tool.title}</span>
                <span className="mt-1 block text-[0.875rem] text-fg-2">{tool.body}</span>
                <span className="mt-6 inline-flex items-center gap-1 text-[0.8125rem] font-medium">
                  {tool.cta} <Icon name={tool.external ? "external" : "arrow-right"} size={13} />
                </span>
              </>
            );
            return (
              <li key={tool.href} className="overflow-hidden rounded-[28px] border border-line bg-bg transition-colors hover:border-fg/20">
                {tool.external ? (
                  <a href={tool.href} target="_blank" rel="noreferrer" className="block h-full p-6 hover:bg-subtle">
                    {inner}
                  </a>
                ) : (
                  <Link href={tool.href} className="block h-full p-6 hover:bg-subtle">
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-16 grid gap-12 lg:grid-cols-2">
          <section id="docs" aria-labelledby="docs-title" className="scroll-mt-24">
            <h2 id="docs-title" className="text-[length:var(--text-h3)] font-semibold">
              {t("Key files in the kit", "包里的关键文件")}
            </h2>
            <p className="mt-1 text-[0.875rem] text-fg-2">{t("Paths inside .molar/v10/ after installing.", "安装后位于 .molar/v10/ 内的路径。")}</p>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {[
                ["README.md", t("The only entry point the model reads first", "模型最先读取的唯一入口")],
                ["skill/tob-platform-ui/SKILL.md", t("Page-generation Skill", "页面生成 Skill")],
                ["skill/tob-platform-ui/references/react-output-contract.md", t("React delivery contract", "React 代码交付契约")],
                ["components/molar-design/COMPONENT_USAGE.md", t("Component usage contract", "组件调用契约")],
                ["components/molar-design/references/common-layout/", t("Common Layout recipes, screenshots, measurements", "Common Layout 配方、截图和量值")],
                ["scripts/validate-react-output.mjs", t("Static check for generated apps", "生成应用的静态校验")],
              ].map(([file, what]) => (
                <li key={file} className="flex flex-col gap-0.5 py-3.5">
                  <code className="font-mono text-[0.8125rem]">{file}</code>
                  <span className="text-[0.8125rem] text-fg-2">{what}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-col gap-10">
            <section id="support" aria-labelledby="support-title" className="scroll-mt-24">
              <h2 id="support-title" className="text-[length:var(--text-h3)] font-semibold">
                {t("Support", "支持")}
              </h2>
              <ul className="mt-4 flex flex-col gap-2 text-[0.9375rem]">
                <li>
                  {t("Skill and installer: ", "Skill 和安装器：")}
                  {ext(`${site.github}/issues`, "strata-ui-skill issues")}
                </li>
                <li>
                  {t("Components: ", "组件：")}
                  {ext(`${site.libraryRepo}/issues`, "molar-design-system issues")}
                </li>
                <li>{t("A page came out wrong? Point at the exact spot and ask the model to fix it from the package’s specs first.", "页面生成得不对？先指出具体位置，让模型按包里的规范修改。")}</li>
              </ul>
            </section>
            <section id="contribute" aria-labelledby="contribute-title" className="scroll-mt-24">
              <h2 id="contribute-title" className="text-[length:var(--text-h3)] font-semibold">
                {t("Contribute", "参与贡献")}
              </h2>
              <p className="mt-3 text-[0.9375rem] text-fg-2">
                {t(
                  "New reusable rules are recorded in the library’s decision store only after explicit approval; proposals and rejected ideas don’t become rules. Re-run the evaluation cases after important updates.",
                  "可复用的新规则经明确批准后才记录到组件库的决策知识库，提案和被拒绝的内容不会自动成为规范。重要更新后按评估场景回归。",
                )}
              </p>
            </section>
            <section id="about" aria-labelledby="about-title" className="scroll-mt-24">
              <h2 id="about-title" className="text-[length:var(--text-h3)] font-semibold">
                {t("About", "关于")}
              </h2>
              <p className="mt-3 text-[0.9375rem] text-fg-2">
                {t(
                  `${site.name} documents the Strata UI Skill and the Molar dark-theme React component library it ships with, replicated 1:1 from the Molar Figma library.`,
                  `${site.name} 是 Strata UI Skill 及其内置的 Molar 深色主题 React 组件库的文档站。组件按 Molar Figma 组件库 1:1 复刻。`,
                )}
              </p>
            </section>
          </div>
        </div>
      </Container>
    </>
  );
}
