import { notFound } from "next/navigation";
import { LANGS, type Lang } from "@/strata/i18n";
import { FULLSCREEN_DEMOS } from "@/strata/content/components";
import { FullscreenDemo } from "@/strata/site/molar-demo";

export const generateStaticParams = () => LANGS.flatMap((lang) => FULLSCREEN_DEMOS.map((demo) => ({ lang, demo })));
export const metadata = { robots: { index: false } };

/** Full-viewport library demos (the in-tool workspace), shown in an iframe on the docs page. */
export default async function DemoEmbed({ params }: { params: Promise<{ lang: string; demo: string }> }) {
  const { lang, demo } = await params;
  if (!FULLSCREEN_DEMOS.includes(demo) || !LANGS.includes(lang as Lang)) notFound();
  return <FullscreenDemo demo={demo} />;
}
