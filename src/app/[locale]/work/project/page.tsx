import { getProjectBuilder } from "@/content/project-builder";
import { ProjectBuilderWorkspace } from "@/features/project-builder/components/project-builder-workspace";
import { isLocale, localizePath } from "@/i18n";
import { createPageMetadata } from "@/lib/seo/metadata";
import { Container } from "@/ui/layout/container";

interface ProjectBuilderPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: ProjectBuilderPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const content = getProjectBuilder(locale);

  return createPageMetadata({
    title: content.title,
    description: content.description,
    path: "/work/project",
    locale,
  });
}

export default async function ProjectBuilderPage({ params }: ProjectBuilderPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) return null;
  const content = getProjectBuilder(locale);

  return (
    <Container className="site-viewport flex flex-col py-3 lg:py-3 lg:[@media(min-height:850px)]:h-[var(--site-viewport-height)] lg:[@media(min-height:850px)]:overflow-hidden">
      <header className="shrink-0 border-b border-border pb-2">
        <h1 className="font-editorial text-3xl tracking-tight text-fg sm:text-4xl">
          {content.title}
        </h1>
        <p className="mt-0.5 text-sm leading-6 text-fg-secondary">
          {content.description}
        </p>
      </header>
      <ProjectBuilderWorkspace
        content={content}
        contactHref={`${localizePath("/contact", locale)}?topic=support&source=project`}
      />
    </Container>
  );
}
