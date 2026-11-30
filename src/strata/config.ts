/**
 * Product-level settings for the Strata site: the Strata UI Skill and the Molar component
 * library it ships with. External links point at the team's real repositories.
 */
export const site = {
  name: "Strata",
  tagline: "Generate ToB pages from the Molar component library.",
  taglineZh: "用 Molar 组件库生成 B 端页面。",
  /** Version of the Strata UI Skill installer (package.json of strata-ui-skill). */
  version: "0.1.12",
  releasedAt: "2026-11-24",
  /** The component library inside the Skill. */
  packageName: "@molar/design-system",
  github: "https://github.com/Katchouou/strata-ui-skill",
  libraryRepo: "https://github.com/Katchouou/molar-design-system",
  releases: "https://github.com/Katchouou/strata-ui-skill/releases/tag/v10",
  zip: "https://github.com/Katchouou/strata-ui-skill/blob/main/distribution/molar-v10.zip?raw=true",
} as const;

/** Installs the Skill entry points for Codex and Claude Code into the current project. */
export const installCommand = "npx --yes github:Katchouou/strata-ui-skill --target auto";

export const githubPath = (path: string) => `${site.github}/tree/main/${path}`;
