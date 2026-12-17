import { afterEach, describe, expect, it, vi } from "vitest";
import { supportsWebGL } from "./webgl-support";

describe("supportsWebGL", () => {
  afterEach(() => vi.restoreAllMocks());

  it("detects WebGL 2 and releases the temporary context", () => {
    const loseContext = vi.fn();
    const getExtension = vi.fn(() => ({ loseContext }));
    const getContext = vi.spyOn(HTMLCanvasElement.prototype, "getContext");

    getContext.mockReturnValue({ getExtension } as unknown as WebGL2RenderingContext);

    expect(supportsWebGL()).toBe(true);
    expect(getContext).toHaveBeenCalledWith("webgl2");
    expect(getExtension).toHaveBeenCalledWith("WEBGL_lose_context");
    expect(loseContext).toHaveBeenCalledOnce();
  });

  it("returns false when WebGL is unavailable", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(null);
    expect(supportsWebGL()).toBe(false);
  });

  it("contains context initialization exceptions", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(() => {
      throw new Error("Graphics unavailable");
    });

    expect(supportsWebGL()).toBe(false);
  });

  it("supports contexts without the context-loss extension", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
      getExtension: () => null,
    } as unknown as WebGL2RenderingContext);

    expect(supportsWebGL()).toBe(true);
  });
});

it("returns false when no document exists", () => {
  vi.stubGlobal("document", undefined);
  try {
    expect(supportsWebGL()).toBe(false);
  } finally {
    vi.unstubAllGlobals();
  }
});
