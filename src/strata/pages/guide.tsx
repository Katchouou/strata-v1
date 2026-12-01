import { Suspense } from "react";
import { installCommand, site } from "@/strata/config";
import { tFor, type Lang } from "@/strata/i18n";
import { Link } from "@/strata/i18n/link";
import { pageMeta } from "@/strata/meta";
import { CodeBlock, CommandLine } from "@/strata/site/code-block";
import { FaqList, type FaqItem } from "@/strata/site/faq";
import { Container, PageHero, SecondaryLink, SectionHead } from "@/strata/site/parts";
import { PromptBuilder } from "@/strata/site/prompt-builder";
import { Reveal } from "@/strata/site/reveal";
import { Skeleton } from "@/strata/ui/display";
import { buildPrompt, defaultInput, PROMPT_TEMPLATE } from "@/strata/content/skill";

export const metaFor = (lang: Lang) =>
  pageMeta(
    lang,
    "/guide",
    lang === "zh" ? "指南" : "Guide",
    lang === "zh" ? "一条命令安装 Strata UI Skill，然后发截图或描述需求，生成使用 Molar 组件的页面。" : "Install the Strata UI Skill with one command, then send a screenshot or a description to generate a page built from Molar components.",
  );

export function GuidePage({ lang }: { lang: Lang }) {
  const t = tFor(lang);
  const example = buildPrompt({ ...defaultInput({ pattern: "workflow", lang }), screenshot: true }, lang);

  const steps = [
    {
      n: t("Install", "安装"),
      title: t("Run one command in the project folder.", "在项目文件夹里运行一条命令。"),
      body: t("It sets up the Skill entry for Codex and Claude Code; both share the full package in .molar/v10/.", "它为 Codex 和 Claude Code 配置 Skill 入口，两者共用 .molar/v10/ 里的完整原包。"),
      link: null,
    },
    {
      n: t("Ask", "提需求"),
      title: t("Open a new AI session and say what you need.", "打开新的 AI 会话，说出需求。"),
      body: t("Send a screenshot with “Generate this page”, or describe the page. You don’t need to name components or variants.", "发截图说「生成这个页面」，或直接描述页面。不需要指定组件名或 variant。"),
      link: { href: "/patterns", label: t("Browse patterns", "浏览模式") },
    },
    {
      n: t("Contract", "页面契约"),
      title: t("The Skill builds a page contract from your material.", "Skill 根据你的材料建立页面契约。"),
      body: t("Copy, fields, states and flows come from your request or screenshot. It never invents business facts.", "文案、字段、状态和流程都来自你的需求或截图，不会编造业务事实。"),
      link: null,
    },
    {
      n: t("Compose", "组合"),
      title: t("It picks Molar components from these docs.", "按这些文档挑选 Molar 组件。"),
      body: t("Composite components first, page CSS only for layout, 1440 × 900 with the measured shell.", "优先使用组合组件，页面 CSS 只负责布局，按实测外壳做 1440 × 900。"),
      link: { href: "/components", label: t("Components", "组件") },
    },
    {
      n: t("Check", "验收"),
      title: t("Static checks, then one basic acceptance.", "先静态校验，再做一次基础验收。"),
      body: t(
        "validate-react-output.mjs, typecheck and build, then component calls, states, events and layout. Deep visual regression only when you ask.",
        "validate-react-output.mjs、类型检查和构建，然后检查组件调用、状态、事件和布局。完整视觉回归只在你要求时进行。",
      ),
      link: null,
    },
  ];

  const outputs = [
    [t("Molar React / TypeScript app", "Molar React / TypeScript 应用"), t("Default. The delivery folder is the app root; components import from @molar/design-system.", "默认交付。交付目录本身就是应用根目录，组件从 @molar/design-system 引入。")],
    [t("Standalone HTML", "独立 HTML"), t("Only when you ask for HTML explicitly.", "只在你明确要求 HTML 时。")],
    [t("Editable Figma design", "可编辑 Figma 设计"), t("Layers, variables and layout rules, written by an agent that can operate Figma.", "可编辑图层、变量和布局规则，由能操作 Figma 的智能体写入。")],
    [t("Acceptance notes", "验收说明"), t("Which components were reused, what was added at page level, assumptions and what wasn’t verified.", "复用了哪些组件、页面层补充了什么、业务假设和未验证的部分。")],
  ];

  const recovery: FaqItem[] = [
    {
      q: t("Something on the page is wrong", "页面某处不对"),
      a: t("Point at the exact spot and say “fix it according to the component specs in the package”. You don’t need to paste rules again.", "指出具体位置，让模型「根据包里的组件规范修改」。不需要重新粘贴规则。"),
      icon: "alert",
    },
    {
      q: t("It rebuilt a component with plain HTML", "它用普通 HTML 重建了组件"),
      a: t("Name the composite component it should use (for example SidePanel or Table) and ask it to call the public export instead.", "指明应该使用的组合组件（例如 SidePanel 或 Table），要求改为调用公开导出。"),
      icon: "layers",
    },
    {
      q: t("It added fields or steps I didn’t ask for", "它加了我没要的字段或步骤"),
      a: t("Visible facts must come from your material. Ask it to remove anything not in the request or screenshot.", "页面上的可见事实必须来自你的材料。要求删掉需求和截图里没有的内容。"),
      icon: "book",
    },
    {
      q: t("I want an HTML or Figma version", "我想要 HTML 或 Figma 版本"),
      a: t("Say so explicitly. React is the default, and a screenshot alone never switches the delivery mode.", "明确说出来。默认是 React，仅凭截图不会切换交付方式。"),
      icon: "grid",
    },
    {
      q: t("I can’t run npx", "我没法运行 npx"),
      a: t("Download the ZIP and send it to a model that can read files, together with your request. Usage is the same.", "下载 ZIP，和需求一起发给能读文件的模型，用法不变。"),
      icon: "swatch",
    },
  ];

  return (
    <>
      <PageHero
        wide
        pill={t("Guide · Strata UI Skill", "指南 · Strata UI Skill")}
        muted={t("From a screenshot or a sentence", "从一张截图或一句话")}
        title={t("to a checked Molar page.", "到一个经过验收的 Molar 页面。")}
        intro={t(
          "The Strata UI Skill bundles the page-generation Skill and the Molar component library. Install it once per project, then ask for pages in plain language.",
          "Strata UI Skill 打包了页面生成 Skill 和 Molar 组件库。每个项目安装一次，然后用自然语言要页面。",
        )}
      />

      <section id="install" aria-labelledby="install-title" className="scroll-mt-24 pb-12 pt-24 sm:pb-16 sm:pt-32">
        <Container wide>
          <div className="grid gap-4 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col justify-between gap-10 rounded-[28px] bg-subtle p-8 sm:p-12">
                <SectionHead
                  id="install-title"
                  title={t("Quick start.", "快速开始。")}
                  intro={t(
                    "Already have Node.js? Run this in your project folder, then ask for pages.",
                    "电脑上已有 Node.js，就在项目文件夹里运行这条命令，然后直接要页面。",
                  )}
                />
                <CommandLine command={installCommand} tone="ink" />
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="flex h-full flex-col gap-3">
                <CodeBlock
                  code={t(
                    `Set up a front-end project in this folder with Strata UI. First run ${installCommand} to install the Skill, then follow its prompts to finish setup. If there's no project here yet, create a React project first. If anything is missing, such as Node.js, install it for me.`,
                    `请帮我在当前文件夹里用 Strata UI 搭好前端项目：先运行 ${installCommand} 安装 Skill，再按它的提示完成配置。这个文件夹里还没有项目就先新建一个 React 项目；缺 Node.js 等任何环境就先帮我装好。`,
                  )}
                  title={t("Or send this to your AI", "或者把这段话发给 AI")}
                  language="text"
                  what={t("Prompt", "提示词")}
                  className="flex-1"
                />
                <div className="flex flex-wrap gap-2">
                  <SecondaryLink href={site.zip} external icon="package" className="h-10 px-4 text-[0.875rem] font-medium">
                    {t("Download the ZIP", "下载 ZIP")}
                  </SecondaryLink>
                  <SecondaryLink href={site.github} external icon="github" className="h-10 px-4 text-[0.875rem] font-medium">
                    {t("strata-ui-skill on GitHub", "GitHub 上的 strata-ui-skill")}
                  </SecondaryLink>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section aria-labelledby="tips-title" className="py-12 sm:py-16">
        <Container wide>
          <Reveal>
            <SectionHead id="tips-title" title={t("Before you generate.", "生成前请注意。")} />
          </Reveal>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col gap-3 rounded-[28px] border border-line bg-bg p-8">
                <p className="text-[length:var(--text-h3)] font-semibold">{t("Use Claude Opus 5.5.", "推荐使用 Claude Opus 5.5。")}</p>
                <p className="text-[0.9375rem] leading-relaxed text-fg-2">
                  {t(
                    "In our tests Codex sometimes skips the Skill’s instructions, possibly a model bias. Try other models if you like and compare.",
                    "目前测试中 Codex 会出现绕过 Skill 指令的情况，可能是模型偏差。也可以自行尝试其他模型。",
                  )}
                </p>
              </div>
            </Reveal>
            <Reveal delay={80}>
              <div className="flex h-full flex-col gap-3 rounded-[28px] border border-line bg-bg p-8">
                <p className="text-[length:var(--text-h3)] font-semibold">{t("Working from a PRD? Summarize it first.", "用 PRD？先让 AI 总结。")}</p>
                <p className="text-[0.9375rem] leading-relaxed text-fg-2">
                  {t(
                    "Don’t send the PRD link. Ask the AI to summarize the PRD first, then generate from the summary, one page at a time for multi-page work. Otherwise open questions in the PRD can be taken as high-priority instructions.",
                    "不要直接发 PRD 链接。先让 AI 总结 PRD，再按总结生成；多个页面分步骤逐个生成。这样 PRD 里还没确定的内容，不会被 AI 当成高优先级指令。",
                  )}
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section aria-labelledby="workflow-title" className="py-12 sm:py-16">
        <Container wide>
          <Reveal>
            <SectionHead id="workflow-title" title={t("Install. Ask. Contract. Compose. Check.", "安装、提需求、页面契约、组合、验收。")} />
          </Reveal>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 80}>
                <li className="group flex h-full flex-col gap-3 rounded-[28px] border border-line bg-bg p-6 transition-colors hover:border-fg/20">
                  <span className="nums flex size-7 items-center justify-center rounded-full border border-line text-[0.8125rem] font-semibold text-fg-2 transition-colors group-hover:border-fg/40 group-hover:text-fg">
                    {i + 1}
                  </span>
                  <p className="text-[length:var(--text-h3)] font-semibold">{s.n}</p>
                  <p className="text-[0.9375rem] font-medium leading-snug">{s.title}</p>
                  <p className="text-[0.875rem] leading-relaxed text-fg-2">{s.body}</p>
                  {s.link && (
                    <Link href={s.link.href} className="mt-auto pt-2 text-[0.875rem] font-medium underline-offset-4 hover:underline">
                      {s.link.label} →
                    </Link>
                  )}
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section id="prompt" aria-labelledby="prompt-title" className="scroll-mt-24 pb-24 pt-12 sm:pb-32 sm:pt-16">
        <Container wide className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <SectionHead
              id="prompt-title"
              title={t("The request template.", "需求模板。")}
              intro={t("One sentence is enough for the Skill. For a complete request, replace each [placeholder], or use the builder below.", "对 Skill 来说一句话就够。想写完整需求时，替换每个 [占位符]，或使用下方的构建器。")}
            />
          </Reveal>
          <Reveal delay={80}>
            <CodeBlock code={PROMPT_TEMPLATE[lang]} title="request.txt" language="text" what={t("Template", "模板")} />
          </Reveal>
        </Container>
      </section>

      <section id="builder" aria-labelledby="builder-title" className="scroll-mt-24 px-3 sm:px-4">
        <div className="mx-auto max-w-[1920px] rounded-[28px] bg-subtle py-16 sm:py-20">
          <Container wide>
            <Reveal>
              <SectionHead
                id="builder-title"
                title={t("Build the request.", "编写需求。")}
                intro={t("Pattern pages link here pre-filled. Copy the request or the JSON, and check it before you run it.", "从模式页跳转过来时会自动预填。复制需求或 JSON，运行前先校验。")}
              />
            </Reveal>
            <div className="mt-10">
              <Suspense fallback={<Skeleton className="h-[40rem]" rounded="panel" />}>
                <PromptBuilder />
              </Suspense>
            </div>
          </Container>
        </div>
      </section>

      <section aria-labelledby="io-title" className="py-16 sm:py-20">
        <Container wide>
          <Reveal>
            <SectionHead id="io-title" title={t("What you get back.", "你会拿到什么。")} />
          </Reveal>
          <ol className="mt-10 divide-y divide-line rounded-2xl border border-line">
            {outputs.map(([k, v], i) => (
              <li key={k} className="grid grid-cols-[2rem_1fr] gap-2 px-5 py-3.5">
                <span className="nums font-mono text-[0.75rem] text-fg-3">{i + 1}</span>
                <span>
                  <span className="text-[0.9375rem] font-semibold">{k}</span>
                  <span className="block text-[0.875rem] text-fg-2">{v}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <h3 className="mb-3 text-[0.9375rem] font-semibold">{t("Example: the workflow page from a screenshot", "示例：根据截图生成工作流页面")}</h3>
            <CodeBlock code={example} title="example-request.txt" language="text" what={t("Example request", "示例需求")} />
          </div>
        </Container>
      </section>

      <section aria-labelledby="recover-title" className="pb-16 sm:pb-20">
        <Container wide>
          <Reveal>
            <SectionHead
              id="recover-title"
              title={t("When the result is off.", "结果不对时怎么办。")}
              intro={t("Say where, and let the model fix it from the package’s own specs.", "说清楚哪里不对，让模型按包里的规范修改。")}
            />
          </Reveal>
          <Reveal delay={80}>
            <FaqList items={recovery} className="mt-10" />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
