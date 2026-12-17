import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo/metadata";
import { getWork } from "@/content/work";
import { isLocale } from "@/i18n";
import { WorkView } from "@/features/work/components/work-view";

interface WorkPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const content = getWork(locale);
  return createPageMetadata({
    title: content.title,
    description: content.description,
    path: "/work",
    locale,
  });
}

export default async function WorkPage({ params }: WorkPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;

  return <WorkView content={getWork(locale)} locale={locale} />;
}
