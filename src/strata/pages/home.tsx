import type { Lang } from "@/strata/i18n";
import { pageMeta } from "@/strata/meta";
import { ChangelogJournal, GlobeCta, HowItWorks, PatternRail, Questions, SkillScroll } from "@/strata/site/home-bottom";
import { HomeHero, LiveLibrary, QuickStart, StackBand } from "@/strata/site/home-top";

export const metaFor = (lang: Lang) =>
  pageMeta(
    lang,
    "/",
    null,
    lang === "zh"
      ? "Strata 是 Strata UI Skill 和 Molar 组件库的文档站：查组件、看真实布局，并用一条命令安装 Skill 生成 B 端页面。"
      : "Strata documents the Strata UI Skill and the Molar component library: look up components, try the real layouts and install the Skill with one command to generate ToB pages.",
  );

/**
 * Strata home, remixed on nor.ma's page: same section shapes and rhythm, component-library
 * content. PRD order: hero → quick start → interactive preview → how it works → featured
 * components → featured patterns → foundations → Skill workflow → maintenance → footer.
 * Copy comes from the language context, so `lang` only picks the metadata.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function HomePage(_props: { lang: Lang }) {
  return (
    <>
      <HomeHero />
      <StackBand />
      <QuickStart />
      <LiveLibrary />
      <HowItWorks />
      <PatternRail />
      <SkillScroll />
      <ChangelogJournal />
      <Questions />
      <GlobeCta />
    </>
  );
}
