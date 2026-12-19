import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Scale, ShieldCheck, Cookie, Building2 } from "lucide-react";

import { DocumentShell } from "@/components/documents/document-shell";
import { DocumentDirectory } from "@/components/documents/document-directory";
import { CookiePreferences } from "@/features/privacy/components/cookie-preferences";
import { getLegalDocument } from "@/content/legal/documents";
import { getLegalNavigation } from "@/content/legal/navigation";
import { getLegalOverview } from "@/content/legal/overview";
import { createPageMetadata } from "@/lib/seo/metadata";
import { isLocale, localizePath } from "@/i18n";

interface PageProps {
  params: Promise<{ locale: string }>;
}

const documents = [
  { id: "privacy", icon: ShieldCheck },
  { id: "cookies", icon: Cookie },
  { id: "imprint", icon: Building2 },
] as const;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const content = getLegalOverview(locale);

  return createPageMetadata({
    title: content.title,
    description: content.description,
    path: "/legal",
    locale,
  });
}

export default async function LegalOverviewPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const content = getLegalOverview(locale);
  const navigation = getLegalNavigation(locale);

  const entries = documents.map(({ id, icon }) => {
    const document = getLegalDocument(locale, id);

    return {
      href: localizePath(`/${id}`, locale),
      title: document.title,
      description: document.description,
      icon,
    };
  });

  return (
    <DocumentShell
      cookiePreferences={<CookiePreferences locale={locale} />}
      homeHref={localizePath("/", locale)}
      title={content.title}
      description={content.description}
      current={localizePath("/legal", locale)}
      icon={Scale}
      pages={navigation.pages}
      shell={navigation.shell}
    >
      <DocumentDirectory
        title={content.directoryTitle}
        description={content.directoryDescription}
        entries={entries}
      />
    </DocumentShell>
  );
}
