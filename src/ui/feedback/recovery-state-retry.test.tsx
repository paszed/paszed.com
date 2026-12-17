import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RecoveryState } from "./recovery-state";

vi.mock("@/hooks/use-connectivity", () => ({
  useConnectivity: () => true,
}));

describe("RecoveryState default retry", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("reloads the document when no reset callback is supplied", () => {
    render(<RecoveryState reason="unavailable" />);
    const reload = vi.fn();
    const button = screen.getByRole("button");
    vi.stubGlobal("window", { location: { reload } });
    try {
      fireEvent.click(button);
      expect(reload).toHaveBeenCalledTimes(1);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
