import { describe, expect, it } from "vitest";
import { buildPageMetadata } from "./page-metadata-builder";

const input = {
  title: "Example page",
  description: "An example description.",
  canonical: "https://example.com/page",
  siteName: "Example",
  locale: "en_US",
  image: {
    url: "/share-card.png",
    width: 1200,
    height: 630,
    alt: "Example",
  },
};

describe("buildPageMetadata", () => {
  it("creates canonical and matching social metadata", () => {
    expect(buildPageMetadata(input)).toEqual({
      title: input.title,
      description: input.description,
      alternates: {
        canonical: input.canonical,
      },
      openGraph: {
        type: "website",
        url: input.canonical,
        siteName: input.siteName,
        title: input.title,
        description: input.description,
        locale: input.locale,
        images: [input.image],
      },
      twitter: {
        card: "summary_large_image",
        title: input.title,
        description: input.description,
        images: [input.image.url],
      },
    });
  });

  it("supports localized alternatives and absolute titles", () => {
    const languages = {
      en: "/page",
      de: "/de/page",
      "x-default": "/page",
    };

    const metadata = buildPageMetadata({
      ...input,
      canonical: "/de/page",
      locale: "de_AT",
      absoluteTitle: true,
      languages,
      alternateLocales: ["en_US"],
      creator: "@example",
      openGraphUrl: new URL("https://example.com/de/page"),
      baseMetadata: {
        applicationName: "Example",
        robots: { index: false, follow: true },
        twitter: { site: "@example" },
      },
    });

    expect(metadata.title).toEqual({ absolute: input.title });
    expect(metadata.alternates).toEqual({
      canonical: "/de/page",
      languages,
    });
    expect(metadata.openGraph).toMatchObject({
      url: new URL("https://example.com/de/page"),
      locale: "de_AT",
      alternateLocale: ["en_US"],
    });
    expect(metadata.twitter).toMatchObject({
      creator: "@example",
      site: "@example",
    });
    expect(metadata.applicationName).toBe("Example");
    expect(metadata.robots).toEqual({ index: false, follow: true });
  });
});
