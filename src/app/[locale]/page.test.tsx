import { Section } from "@/ui/layout/section";
import { describe, expect, it } from "vitest";
import { getProjects } from "@/content/projects";
import { getHome } from "@/content/home";
import { createPageMetadata } from "@/lib/seo/metadata";
import HomePage, { generateMetadata } from "./(standard)/page";

describe("localized home page", () => {
  it.each(["en", "de", "hu"] as const)(
    "generates metadata for %s", async (locale) => {
      const content = getHome(locale);
      expect(await generateMetadata({ params: Promise.resolve({ locale }) }))
        .toEqual(createPageMetadata({
          title: `${content.hero.title} ${content.hero.titleEmphasis}`,
          description: content.hero.description,
          path: "/",
          locale,
        }));
    },
  );

  it("uses English metadata for an invalid locale", async () => {
    const content = getHome("en");
    expect(await generateMetadata({ params: Promise.resolve({ locale: "xx" }) }))
      .toEqual(createPageMetadata({
        title: `${content.hero.title} ${content.hero.titleEmphasis}`,
        description: content.hero.description,
        path: "/",
        locale: "en",
      }));
  });

  it("returns null for an invalid locale", async () => {
    expect(await HomePage({ params: Promise.resolve({ locale: "xx" }) }))
      .toBeNull();
  });

  it.each(["en", "de", "hu"] as const)(
    "renders the home page for %s", async (locale) => {
      const page = await HomePage({ params: Promise.resolve({ locale }) });
      expect(page).not.toBeNull();
      expect(page?.type).toBe("div");
      const children = Array.isArray(page?.props.children)
        ? page.props.children : [page?.props.children];
      expect(children).toHaveLength(5);

      expect(children[1].props.content).toEqual(getHome(locale).hero);
      expect(children[1].props.locale).toBe(locale);
      expect(children[2].props.content).toEqual(getHome(locale).introduction);
      expect(children[3].type).toBe(Section);
      expect(children[4].props.content).toEqual(getHome(locale).contact);

      const projectList = children[3].props.children.props.children.props.children[1];
      const projects = getProjects(locale);

      expect(projectList.props.projects).toEqual(projects.projects);
      expect(projectList.props.labels).toEqual(projects.labels);
      expect(projectList.props.locale).toBe(locale);
      if (locale === "en") {
        expect(children[0]).not.toBeNull();
      } else {
        expect(children[0]).toBeNull();
      }
    },
  );
});
