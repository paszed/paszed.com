// @vitest-environment jsdom

import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { RecoveryState } from "./recovery-state";

const { connectivity } = vi.hoisted(() => ({
  connectivity: vi.fn(() => true),
}));

vi.mock("@/hooks/use-connectivity", () => ({
  useConnectivity: connectivity,
}));

describe("RecoveryState", () => {
  beforeEach(() => connectivity.mockReturnValue(true));

  it("provides an actionable recovery screen", () => {
    const retry = vi.fn();
    render(<RecoveryState reason="unavailable" onRetry={retry} />);
    expect(screen.getByRole("heading")).toBeInTheDocument();
    const button = screen.getByRole("button");
    expect(button).toBeEnabled();
    fireEvent.click(button);
    expect(retry).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("link")).toHaveAttribute("href", "/");
  });

  it("disables retries while offline", () => {
    connectivity.mockReturnValue(false);
    const retry = vi.fn();
    render(<RecoveryState reason="unavailable" onRetry={retry} />);
    expect(screen.getByRole("button")).toBeDisabled();
    fireEvent.click(screen.getByRole("button"));
    expect(retry).not.toHaveBeenCalled();
    expect(screen.getByRole("link")).toBeInTheDocument();
  });

  it.each([true, false])("preserves not-found semantics when online=%s", (online) => {
    connectivity.mockReturnValue(online);
    render(<RecoveryState reason="not_found" />);
    expect(screen.getByText("404")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute("href", "/");
  });

  it("displays the supplied diagnostic reference", () => {
    render(<RecoveryState reason="unavailable" reference="incident-123" />);
    expect(screen.getByText(/incident-123/)).toBeInTheDocument();
  });

  it("supports full-screen recovery", () => {
    const { container } = render(
      <RecoveryState reason="unavailable" fullScreen />,
    );
    expect(container.querySelector("section")).toHaveClass("min-h-dvh");
  });
});
