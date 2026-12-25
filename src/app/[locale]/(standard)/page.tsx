import { Section } from "@/ui/layout/section";
import { SectionTitle } from "@/ui/typography";
import type { Metadata } from "next";

import { JsonLd } from "@/lib/seo/components/json-ld";
import { createPersonSchema } from "@/lib/seo/person-schema";
import { createWebsiteSchema } from "@/lib/seo/website-schema";

import { createPageMetadata } from "@/lib/seo/metadata";

import {
  ContactSection,
  Hero,
  IntroductionSection,
} from "@/features/home/components";
import { Container } from "@/ui";
import { getProjects } from "@/content/projects";
import { ProjectList } from "@/features/projects/components/project-list";
import { getHome } from "@/content/home";
import { isLocale } from "@/i18n";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const content = isLocale(locale) ? getHome(locale) : getHome("en");

  return createPageMetadata({
    title: `${content.hero.title} ${content.hero.titleEmphasis}`,
    description: content.hero.description,
    path: "/",
    locale: isLocale(locale) ? locale : "en",
  });
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) return null;

  const content = getHome(locale);
  const projects = getProjects(locale);

  return (
    <div>
      {locale === "en" ? (
        <>
          <JsonLd id="person-schema" data={createPersonSchema()} />
          <JsonLd id="website-schema" data={createWebsiteSchema()} />
        </>
      ) : null}
      <Hero content={content.hero} locale={locale} />
      <IntroductionSection content={content.introduction} locale={locale} />
      <Section>
        <Container>
          <div>
            <SectionTitle className="mb-5 sm:mb-10">
              {projects.eyebrow}
            </SectionTitle>
            <ProjectList
              projects={projects.projects}
              locale={locale}
              labels={projects.labels}
            />
          </div>
        </Container>
      </Section>
      <ContactSection content={content.contact} locale={locale} />
    </div>
  );
}
