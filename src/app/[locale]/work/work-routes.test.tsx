import { describe, expect, it } from "vitest";
import { getWork } from "@/content/work";
import { getProjectBuilder } from "@/content/project-builder";
import { createPageMetadata } from "@/lib/seo/metadata";
import { localizePath } from "@/i18n";
import { WorkView } from "@/features/work/components/work-view";
import { ProjectBuilderWorkspace } from "@/features/project-builder/components/project-builder-workspace";
import { Container } from "@/ui/layout/container";
import { PageTransition } from "@/ui/layout/page-transition";
import WorkPage, { generateMetadata as workMetadata } from "./page";
import WorkTemplate from "./template";
import ProjectPage, { generateMetadata as projectMetadata } from "./project/page";
import ProjectTemplate from "./project/template";

describe("Localized work routes", () => {
  it.each(["en", "de", "hu"] as const)(
    "renders the work page and metadata for %s",
    async locale => {
      const params = Promise.resolve({ locale });
      const content = getWork(locale);

      expect(await workMetadata({ params })).toEqual(
        createPageMetadata({
          title: content.title,
          description: content.description,
          locale,
          path: "/work",
        }),
      );

      const page = await WorkPage({ params });

      expect(page?.type).toBe(WorkView);
      expect(page?.props.locale).toBe(locale);
      expect(page?.props.content).toEqual(content);
    },
  );

  it.each(["en", "de", "hu"] as const)(
    "renders the project builder and localized handoff for %s",
    async locale => {
      const params = Promise.resolve({ locale });
      const content = getProjectBuilder(locale);

      expect(await projectMetadata({ params })).toEqual(
        createPageMetadata({
          title: content.title,
          description: content.description,
          locale,
          path: "/work/project",
        }),
      );

      const page = await ProjectPage({ params });

      expect(page?.type).toBe(Container);

      const [header, workspace] = page!.props.children;

      expect(header.type).toBe("header");
      expect(workspace.type).toBe(ProjectBuilderWorkspace);
      expect(workspace.props.content).toEqual(content);
      expect(workspace.props.contactHref).toBe(
        `${localizePath("/contact", locale)}?topic=support&source=project`,
      );
    },
  );

  it("rejects unsupported locales", async () => {
    const params = Promise.resolve({ locale: "unknown" });

    expect(await WorkPage({ params })).toBeNull();
    expect(await ProjectPage({ params })).toBeNull();
    expect(await workMetadata({ params })).toEqual({});
    expect(await projectMetadata({ params })).toEqual({});
  });

  it.each([WorkTemplate, ProjectTemplate])(
    "preserves children in page transitions",
    Template => {
      const children = <div>Page content</div>;
      const result = Template({ children });

      expect(result.type).toBe(PageTransition);
      expect(result.props.children).toBe(children);
    },
  );
});
