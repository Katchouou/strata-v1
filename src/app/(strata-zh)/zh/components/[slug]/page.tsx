import { ComponentDetailPage, metaFor, staticParams } from "@/strata/pages/component-detail";

export const generateStaticParams = staticParams;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  return metaFor("zh", (await params).slug);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <ComponentDetailPage lang="zh" slug={(await params).slug} />;
}
