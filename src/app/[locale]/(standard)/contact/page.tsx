import { resolveContactPreset } from "@/features/contact/components/resolve-contact-preset";
import { getProjectBuilder } from "@/content/project-builder";
import { resolveContactTopic } from "@/features/contact/components/resolve-contact-topic";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo/metadata";

import { getContact } from "@/content/contact";
import { ContactView } from "@/features/contact/components";
import { isLocale } from "@/i18n";

interface ContactPageProps {
  params: Promise<{ locale: string }>;
  searchParams?: Promise<{
    topic?: string | string[]; offering?: string | string[];
    source?: string | string[];
  }>;
}

export async function generateMetadata({
  params,
}: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) return {};

  const content = getContact(locale);

  return createPageMetadata({
    title: content.title,
    description: content.description,
    path: "/contact",
    locale,
  });
}

export default async function ContactPage({ params, searchParams }: ContactPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) return null;

  const content = getContact(locale);

  const query = await searchParams;
  const initialTopic = resolveContactTopic(query?.topic);
  const initialPreset = query?.source === "project"
    ? null
    : resolveContactPreset(query?.offering, initialTopic, content.correspondence);

  return (
    <ContactView
      content={content}
      projectCopy={getProjectBuilder(locale).handoff}
      initialTopic={initialTopic} initialPreset={initialPreset}
      projectSource={query?.source === "project" && initialTopic === "support"}
    />
  );
}
