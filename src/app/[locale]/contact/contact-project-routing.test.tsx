import { describe, expect, it } from "vitest";
import { getContact } from "@/content/contact";
import { getProjectBuilder } from "@/content/project-builder";
import ContactPage from "./page";

describe("Contact project routing", () => {
  it.each(["en", "de", "hu"] as const)(
    "enables the project handoff with the correct localized content in %s",
    async locale => {
      const page = await ContactPage({
        params: Promise.resolve({ locale }),
        searchParams: Promise.resolve({
          source: "project",
          topic: "support",
          offering: "web",
        }),
      });

      expect(page?.props.initialTopic).toBe("support");
      expect(page?.props.initialPreset).toBeNull();
      expect(page?.props.projectSource).toBe(true);
      expect(page?.props.projectCopy).toEqual(getProjectBuilder(locale).handoff);
    },
  );

  it("does not accept a project source on an unrelated topic", async () => {
    const page = await ContactPage({
      params: Promise.resolve({ locale: "en" }),
      searchParams: Promise.resolve({
        source: "project",
        topic: "technical",
      }),
    });

    expect(page?.props.projectSource).toBe(false);
  });

  it("uses an offering preset for ordinary work inquiries", async () => {
    const page = await ContactPage({
      params: Promise.resolve({ locale: "en" }),
      searchParams: Promise.resolve({
        topic: "support",
        offering: "web",
      }),
    });

    expect(page?.props.projectSource).toBe(false);
    expect(page?.props.initialPreset).toMatchObject({
      topic: "support",
      subject: getContact("en").correspondence.offerings.web.subject,
      guidance: getContact("en").correspondence.offerings.web.guidance,
    });
  });
});
