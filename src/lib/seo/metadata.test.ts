import { describe, expect, it } from "vitest";

import { site } from "@/config/site";
import { createPageMetadata } from "./metadata";

describe("createPageMetadata", () => {
  it.each([
    ["en", "/", `${site.url}/`],
    ["de", "/", `${site.url}/de`],
    ["hu", "/", `${site.url}/hu`],
    ["en", "/about", `${site.url}/about`],
    ["de", "/about", `${site.url}/de/about`],
    ["hu", "/about", `${site.url}/hu/about`],
    ["en", "/contact", `${site.url}/contact`],
    ["de", "/contact", `${site.url}/de/contact`],
    ["hu", "/contact", `${site.url}/hu/contact`],
    ["en", "/privacy", `${site.url}/privacy`],
    ["de", "/privacy", `${site.url}/de/privacy`],
    ["hu", "/privacy", `${site.url}/hu/privacy`],
    ["en", "/projects", `${site.url}/projects`],
    ["de", "/projects", `${site.url}/de/projects`],
    ["hu", "/projects", `${site.url}/hu/projects`],
    ["en", "/specs", `${site.url}/specs`],
    ["de", "/specs", `${site.url}/de/specs`],
    ["hu", "/specs", `${site.url}/hu/specs`],
  ] as const)("sets the canonical for %s %s", (locale, path, canonical) => {
    const metadata = createPageMetadata({
      title: "Test page",
      description: "Test description",
      path,
      locale,
    });

    expect(metadata.title).toEqual(path === "/" ? { absolute: site.title } : "Test page");
    expect(metadata.twitter).toMatchObject({ title: path === "/" ? site.title : "Test page" });
    expect(metadata.alternates?.canonical).toBe(canonical);
    expect(metadata.openGraph).toMatchObject({
      url: canonical,
      title: path === "/" ? site.title : "Test page",
      description: "Test description",
    });
  });

  it("provides reciprocal language alternates and an English default", () => {
    const metadata = createPageMetadata({
      title: "About",
      description: "About page",
      path: "/about",
      locale: "hu",
    });

    expect(metadata.alternates?.languages).toEqual({
      en: `${site.url}/about`,
      de: `${site.url}/de/about`,
      hu: `${site.url}/hu/about`,
      "x-default": `${site.url}/about`,
    });
    expect(metadata.openGraph).toMatchObject({ locale: "hu_HU", alternateLocale: ["en_US", "de_AT"] });
  });
});
