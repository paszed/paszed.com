import { CookiePreferences } from "@/features/privacy/components/cookie-preferences";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Scale } from "lucide-react";

import { DocumentShell } from "@/components/documents/document-shell";
import { DocumentSections } from "@/components/documents/document-sections";
import { getLegalDocument } from "@/content/legal/documents";
import { getLegalNavigation } from "@/content/legal/navigation";
import { createPageMetadata } from "@/lib/seo/metadata";
import { isLocale, localizePath } from "@/i18n";
import { site } from "@/config/site";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const content = getLegalDocument(locale, "imprint");

  return createPageMetadata({
    title: content.title,
    description: content.description,
    path: "/imprint",
    locale,
  });
}

export default async function LegalPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const content = getLegalDocument(locale, "imprint");
  const navigation = getLegalNavigation(locale);

  return (
    <DocumentShell
      cookiePreferences={<CookiePreferences locale={locale} />}
      homeHref={localizePath("/", locale)}
      title={content.title}
      description={content.description}
      current={localizePath("/imprint", locale)}
      icon={Scale}
      pages={navigation.pages}
      shell={navigation.shell}
    >
      <DocumentSections sections={content.sections} />
      <a href={`mailto:${site.email}`}>{site.email}</a>
    </DocumentShell>
  );
}
