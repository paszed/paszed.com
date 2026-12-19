// @vitest-environment jsdom

import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import { locales, localizePath } from "@/i18n";
import { getLegalDocument } from "@/content/legal/documents";
import { getLegalNavigation } from "@/content/legal/navigation";
import PrivacyPage, {
  generateMetadata as privacyMetadata,
} from "./(documents)/privacy/page";
import CookiesPage, {
  generateMetadata as cookiesMetadata,
} from "./(documents)/cookies/page";
import ImprintPage, {
  generateMetadata as imprintMetadata,
} from "./(documents)/imprint/page";

const routes = [
  { name: "privacy", Page: PrivacyPage, metadata: privacyMetadata },
  { name: "cookies", Page: CookiesPage, metadata: cookiesMetadata },
  { name: "imprint", Page: ImprintPage, metadata: imprintMetadata },
] as const;

describe.each(routes)("$name legal route", ({ name, Page, metadata }) => {
  it.each(locales)(
    "renders the complete localized document: %s",
    async (locale) => {
      const content = getLegalDocument(locale, name);
      const navigation = getLegalNavigation(locale);
      render(await Page({ params: Promise.resolve({ locale }) }));

      expect(
        screen.getByRole("heading", { level: 1, name: content.title }),
      ).toBeInTheDocument();
      expect(screen.getByText(content.description)).toBeInTheDocument();

      const nav = screen.getByRole("navigation", {
        name: navigation.shell.navigationLabel,
      });
      const links = within(nav).getAllByRole("link");
      expect(links).toHaveLength(4);

      for (const page of navigation.pages) {
        const link = within(nav).getByRole("link", { name: page.label });
        expect(link).toHaveAttribute("href", page.href);
        if (page.href === localizePath(`/${name}`, locale)) {
          expect(link).toHaveAttribute("aria-current", "page");
        } else {
          expect(link).not.toHaveAttribute("aria-current");
        }
      }

      expect(
        within(screen.getByRole("article")).getAllByRole("heading", {
          level: 2,
        }),
      ).toHaveLength(content.sections.length);

      if (name !== "cookies") {
        expect(screen.getByRole("link", { name: site.email })).toHaveAttribute(
          "href",
          `mailto:${site.email}`,
        );
      }
    },
  );

  it.each(locales)("generates localized metadata: %s", async (locale) => {
    const content = getLegalDocument(locale, name);
    const result = await metadata({ params: Promise.resolve({ locale }) });
    expect(result.title).toBe(content.title);
    expect(result.description).toBe(content.description);
    expect(result.alternates?.canonical).toBe(
      `${site.url}${localizePath(`/${name}`, locale)}`,
    );
  });

  it("does not generate metadata for unsupported locales", async () => {
    expect(
      await metadata({ params: Promise.resolve({ locale: "invalid" }) }),
    ).toEqual({});
  });

  it("rejects unsupported locales", async () => {
    await expect(
      Page({ params: Promise.resolve({ locale: "invalid" }) }),
    ).rejects.toThrow();
  });
});
