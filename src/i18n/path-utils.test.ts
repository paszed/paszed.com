import { describe, expect, it } from "vitest";
import { isSupportedLocale, prefixLocalePath, splitPath } from "./path-utils";

describe("isSupportedLocale", () => {
  const locales = ["en", "de", "sq"] as const;

  it.each(locales)("accepts supported locale %s", (locale) => {
    expect(isSupportedLocale(locale, locales)).toBe(true);
  });

  it.each(["EN", "fr", "", null, undefined, 1])(
    "rejects unsupported locale %j",
    (value) => {
      expect(isSupportedLocale(value, locales)).toBe(false);
    },
  );
});

describe("splitPath", () => {
  it.each([
    ["/projects", "/projects", ""],
    ["/projects?tab=all", "/projects", "?tab=all"],
    ["/projects#details", "/projects", "#details"],
    ["/projects?tab=all#details", "/projects", "?tab=all#details"],
    ["?tab=all", "/", "?tab=all"],
    ["", "/", ""],
  ])("separates path and suffix for %s", (href, path, suffix) => {
    expect(splitPath(href)).toEqual({ path, suffix });
  });
});

describe("prefixLocalePath", () => {
  it.each([
    ["/", "en", "/"],
    ["/", "de", "/de"],
    ["/projects", "en", "/projects"],
    ["/projects", "de", "/de/projects"],
    ["/projects/", "de", "/de/projects"],
    ["/projects/", "en", "/projects"],
    ["/?tab=all#details", "de", "/de?tab=all#details"],
    ["/projects/?tab=all#details", "hu", "/hu/projects?tab=all#details"],
    ["/projects?tab=all#details", "en", "/projects?tab=all#details"],
  ])("localizes %s for %s", (href, locale, expected) => {
    expect(prefixLocalePath(href, locale, "en")).toBe(expected);
  });
});
