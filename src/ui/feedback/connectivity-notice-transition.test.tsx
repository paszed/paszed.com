import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ConnectivityNotice } from "./connectivity-notice";

const state = vi.hoisted(() => ({ online: true }));

vi.mock("@/hooks/use-connectivity", () => ({
  useConnectivity: () => state.online,
}));

describe("ConnectivityNotice transitions", () => {
  it("announces connectivity loss and clears the notice after recovery", () => {
    state.online = true;
    const view = render(<ConnectivityNotice />);
    const status = screen.getByRole("status");
    expect(status).toHaveAttribute("aria-live", "polite");
    expect(status).toHaveAttribute("aria-atomic", "true");
    expect(status).toHaveClass("sr-only");
    expect(status).toBeEmptyDOMElement();

    state.online = false;
    view.rerender(<ConnectivityNotice />);
    expect(status).not.toBeEmptyDOMElement();
    expect(status).toHaveClass("bottom-0", "pointer-events-none");
    expect(status).not.toHaveClass("sr-only");
    expect(status.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
    expect(status).toHaveTextContent(/offline/i);

    state.online = true;
    view.rerender(<ConnectivityNotice />);
    expect(screen.getByRole("status")).toBe(status);
    expect(status).toHaveClass("sr-only");
    expect(status).toBeEmptyDOMElement();
  });
});
