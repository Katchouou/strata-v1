import { notFound } from "next/navigation";
import { LANGS, type Lang } from "@/strata/i18n";
import { PATTERN_SCREENS } from "@/strata/molar/patterns";

export const generateStaticParams = () => LANGS.flatMap((lang) => Object.keys(PATTERN_SCREENS).map((slug) => ({ lang, slug })));
export const metadata = { robots: { index: false } };

export default async function PatternEmbed({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  const Screen = PATTERN_SCREENS[slug];
  if (!Screen || !LANGS.includes(lang as Lang)) notFound();
  return <Screen lang={lang as Lang} />;
}
