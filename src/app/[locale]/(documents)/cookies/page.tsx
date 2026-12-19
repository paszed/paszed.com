import { CookiePreferences } from "@/features/privacy/components/cookie-preferences";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cookie } from "lucide-react";

import { DocumentShell } from "@/components/documents/document-shell";
import { DocumentSections } from "@/components/documents/document-sections";
import { getLegalDocument } from "@/content/legal/documents";
import { getLegalNavigation } from "@/content/legal/navigation";
import { createPageMetadata } from "@/lib/seo/metadata";
import { isLocale, localizePath } from "@/i18n";


interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const content = getLegalDocument(locale, "cookies");

  return createPageMetadata({
    title: content.title,
    description: content.description,
    path: "/cookies",
    locale,
  });
}

export default async function LegalPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const content = getLegalDocument(locale, "cookies");
  const navigation = getLegalNavigation(locale);

  return (
    <DocumentShell
      cookiePreferences={<CookiePreferences locale={locale} />}
      homeHref={localizePath("/", locale)}
      title={content.title}
      description={content.description}
      current={localizePath("/cookies", locale)}
      icon={Cookie}
      pages={navigation.pages}
      shell={navigation.shell}
    >
      <DocumentSections sections={content.sections} />
      
    </DocumentShell>
  );
}
