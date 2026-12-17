import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useReducedMotion } from "./use-reduced-motion";

describe("reduced motion server rendering", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("defaults to reduced motion before hydration", () => {
    const matchMedia = vi.fn(() => ({ matches: false }));
    vi.stubGlobal("matchMedia", matchMedia);
    function Probe() {
      return <span>{String(useReducedMotion())}</span>;
    }
    expect(renderToStaticMarkup(<Probe />)).toBe("<span>true</span>");
    expect(matchMedia).not.toHaveBeenCalled();
  });
});
