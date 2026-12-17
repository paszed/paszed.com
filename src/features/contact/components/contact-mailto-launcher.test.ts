import { afterEach, describe, expect, it, vi } from "vitest";
import { openContactMailto } from "./contact-mailto";

describe("openContactMailto", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("passes the composed email to the browser location", () => {
    const location = { href: "" };
    vi.stubGlobal("window", { location });
    const mailto = "mailto:edvard@paszed.com?subject=Hello";
    openContactMailto(mailto);
    expect(location.href).toBe(mailto);
  });
});
