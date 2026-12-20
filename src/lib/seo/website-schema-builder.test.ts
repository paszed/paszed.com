import { describe, expect, it } from "vitest";
import { buildWebsiteSchema } from "./website-schema-builder";

const input = {
  name: "Example",
  url: "https://example.com",
  description: "An example website.",
};

describe("buildWebsiteSchema", () => {
  it("creates a website schema without inventing a publisher", () => {
    expect(buildWebsiteSchema({
      ...input,
      inLanguage: "en",
    })).toEqual({
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://example.com/#website",
      name: "Example",
      url: "https://example.com",
      description: "An example website.",
      inLanguage: "en",
    });
  });

  it("supports multiple languages and an explicit publisher reference", () => {
    const schema = buildWebsiteSchema({
      ...input,
      inLanguage: ["en", "de", "hu"],
      publisherId: "https://example.com/#person",
    });

    expect(schema.inLanguage).toEqual(["en", "de", "hu"]);
    expect(schema.publisher).toEqual({
      "@id": "https://example.com/#person",
    });
  });
});
