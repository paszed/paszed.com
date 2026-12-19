import { PageContactCta } from "@/ui/patterns/page-contact-cta";
import { projectCta } from "@/content/projects/cta";
import { Container } from "@/ui/layout/container";
import { PageHeader } from "@/ui/patterns/page-header";
import { ProjectList } from "@/features/projects/components/project-list";
import { describe, expect, it } from "vitest";
import { getProjects } from "@/content/projects";
import { createPageMetadata } from "@/lib/seo/metadata";
import ProjectsPage, { generateMetadata } from "./page";



describe("localized projects page", () => {
  it.each(["en", "de", "hu"] as const)(
    "generates metadata and renders the project page for %s", async (locale) => {
      expect(await generateMetadata({ params: Promise.resolve({ locale }) }))
        .toEqual(createPageMetadata({
          title: getProjects(locale).title,
          description: getProjects(locale).description,
          path: "/projects",
          locale,
        }));
      const page = await ProjectsPage({ params: Promise.resolve({ locale }) });
      expect(page?.type).toBe(Container);
      expect(page?.props.children).toHaveLength(3);

      const [header, list, cta] = page!.props.children;

      expect(cta.props.children.type).toBe(PageContactCta);
      expect(cta.props.children.props).toMatchObject({
        content: projectCta[locale],
        href: locale === "en" ? "/work" : `/${locale}/work`,
        analyticsId: "projects.work.cta",
        variant: "compact",
      });
      const content = getProjects(locale);

      expect(header.type).toBe(PageHeader);
      expect(header.props).toMatchObject({
        eyebrow: content.eyebrow,
        title: content.title,
        description: content.description,
      });

      expect(list.type).toBe(ProjectList);
      expect(list.props).toMatchObject({
        projects: content.projects,
        locale,
        labels: content.labels,
      });
    },
  );

  it("rejects an invalid locale", async () => {
    const params = Promise.resolve({ locale: "xx" });
    expect(await generateMetadata({ params })).toEqual({});
    expect(await ProjectsPage({ params })).toBeNull();
  });
});
