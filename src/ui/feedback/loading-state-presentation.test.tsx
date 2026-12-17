import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LoadingState } from "./loading-state";

describe("LoadingState presentation", () => {
  it("supports a custom label and class", () => {
    render(<LoadingState label="Preparing workspace" className="custom-loading" />);
    expect(screen.getByRole("status")).toHaveClass("custom-loading");
    expect(screen.getByText("Preparing workspace")).not.toHaveClass("sr-only");
  });

  it("preserves an accessible label in skeleton mode", () => {
    render(<LoadingState variant="skeleton" label="Preparing content" />);
    expect(screen.getByText("Preparing content")).toHaveClass("sr-only");
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");
  });
});
