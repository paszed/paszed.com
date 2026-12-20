// @vitest-environment jsdom

import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import GlobalError from "./global-error";
import GlobalNotFound, { metadata } from "./global-not-found";

beforeEach(() => {
  vi.stubGlobal("matchMedia", vi.fn((query: string) => ({
    matches: true,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })));
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("global recovery documents", () => {
  it("renders a standalone error document", () => {
    const error = Object.assign(new Error("Internal failure"), {
      digest: "global-reference",
    });
    const markup = renderToStaticMarkup(
      <GlobalError error={error} reset={vi.fn()} />,
    );
    const doc = new DOMParser().parseFromString(markup, "text/html");
    expect(doc.documentElement.lang).toBe("en");
    expect(doc.documentElement.classList.contains("dark")).toBe(true);
    expect(doc.querySelector("h1")).not.toBeNull();
    expect(doc.body.textContent).toContain("global-reference");
    expect(doc.body.textContent).not.toContain("Internal failure");
    expect(doc.querySelector("button")).not.toBeNull();
    expect(doc.querySelector("a")?.getAttribute("href")).toBe("/");
  });

  it("renders a standalone not-found document", () => {
    const markup = renderToStaticMarkup(<GlobalNotFound />);
    const doc = new DOMParser().parseFromString(markup, "text/html");
    expect(doc.documentElement.lang).toBe("en");
    expect(doc.querySelector("h1")?.textContent).toBe("Page not found");
    expect(doc.body.textContent).toContain("404");
    expect(doc.querySelector("a")?.getAttribute("href")).toBe("/");
  });

  it("prevents indexing of the global not-found document", () => {
    expect(metadata.robots).toEqual({ index: false, follow: false });
  });
});
