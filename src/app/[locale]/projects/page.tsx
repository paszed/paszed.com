import { projectCta } from "@/content/projects/cta";
import { PageContactCta } from "@/ui/patterns/page-contact-cta";
import { Container } from "@/ui/layout/container";
import { PageHeader } from "@/ui/patterns/page-header";
import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo/metadata";

import { getProjects } from "@/content/projects";
import { isLocale, localizePath } from "@/i18n";
import { ProjectList } from "@/features/projects/components/project-list";

interface ProjectsPageProps {
  params: Promise<{ locale: string }>;
}



export async function generateMetadata({
  params,
}: ProjectsPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) return {};

  const content = getProjects(locale);

  return createPageMetadata({
    title: content.title,
    description: content.description,
    path: "/projects",
    locale,
  });
}

export default async function ProjectsPage({
  params,
}: ProjectsPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) return null;

  const content = getProjects(locale);

  return (
    <Container className="site-viewport py-6 lg:py-8">
      <PageHeader
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />
      <ProjectList
        projects={content.projects}
        locale={locale}
        labels={content.labels}
      />
      <div className="mt-auto pt-8">
        <PageContactCta
          content={projectCta[locale]}
          href={localizePath("/work", locale)}
          analyticsId="projects.work.cta"
          variant="compact"
        />
      </div>
    </Container>
  );
}
