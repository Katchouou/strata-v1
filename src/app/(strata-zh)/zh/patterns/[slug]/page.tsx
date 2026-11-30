import { PatternDetailPage, metaFor, staticParams } from "@/strata/pages/pattern-detail";

export const generateStaticParams = staticParams;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return metaFor("zh", (await params).slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <PatternDetailPage lang="zh" slug={(await params).slug} />;
}
