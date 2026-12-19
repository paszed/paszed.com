// @vitest-environment jsdom

import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { site } from "@/config/site";
import { locales, localizePath } from "@/i18n";
import { getLegalDocument } from "@/content/legal/documents";
import { getLegalNavigation } from "@/content/legal/navigation";
import { getLegalOverview } from "@/content/legal/overview";

import LegalOverviewPage, { generateMetadata } from "./(documents)/legal/page";

describe("legal overview", () => {
  it.each(locales)("renders the localized overview: %s", async (locale) => {
    const content = getLegalOverview(locale);
    const navigation = getLegalNavigation(locale);

    render(
      await LegalOverviewPage({
        params: Promise.resolve({ locale }),
      }),
    );

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: content.title,
      }),
    ).toBeInTheDocument();

    expect(screen.getByText(content.description)).toBeInTheDocument();
    expect(screen.getByText(content.directoryTitle)).toBeInTheDocument();
    expect(screen.getByText(content.directoryDescription)).toBeInTheDocument();

    const nav = screen.getByRole("navigation", {
      name: navigation.shell.navigationLabel,
    });

    expect(within(nav).getAllByRole("link")).toHaveLength(4);

    for (const page of navigation.pages) {
      const link = within(nav).getByRole("link", { name: page.label });

      expect(link).toHaveAttribute("href", page.href);

      if (page.href === localizePath("/legal", locale)) {
        expect(link).toHaveAttribute("aria-current", "page");
      } else {
        expect(link).not.toHaveAttribute("aria-current");
      }
    }

    const article = screen.getByRole("article");

    for (const id of ["privacy", "cookies", "imprint"] as const) {
      const document = getLegalDocument(locale, id);

      const link = within(article).getByRole("link", {
        name: new RegExp(document.title),
      });

      expect(link).toHaveAttribute("href", localizePath(`/${id}`, locale));
      expect(within(link).getByText(document.description)).toBeInTheDocument();
    }
  });

  it.each(locales)("generates localized metadata: %s", async (locale) => {
    const content = getLegalOverview(locale);
    const result = await generateMetadata({
      params: Promise.resolve({ locale }),
    });

    expect(result.title).toBe(content.title);
    expect(result.description).toBe(content.description);
    expect(result.alternates?.canonical).toBe(
      `${site.url}${localizePath("/legal", locale)}`,
    );
  });

  it("returns empty metadata for unsupported locales", async () => {
    expect(
      await generateMetadata({
        params: Promise.resolve({ locale: "invalid" }),
      }),
    ).toEqual({});
  });

  it("rejects unsupported locales", async () => {
    await expect(
      LegalOverviewPage({
        params: Promise.resolve({ locale: "invalid" }),
      }),
    ).rejects.toThrow();
  });
});
