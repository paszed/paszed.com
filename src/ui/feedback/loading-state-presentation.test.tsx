import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LoadingState } from "./loading-state";

describe("LoadingState presentation", () => {
  it("supports a custom label and class", () => {
    render(<LoadingState label="Preparing workspace" className="custom-loading" />);
    expect(screen.getByRole("status")).toHaveClass("custom-loading");
    expect(screen.getByText("Preparing workspace")).not.toHaveClass("sr-only");
  });

  it("centers a larger branded indicator by default", () => {
    render(<LoadingState />);
    const status = screen.getByRole("status");

    expect(status).toHaveClass("flex-col", "items-center", "justify-center");
    expect(status.querySelector("span[aria-hidden]")).toHaveClass(
      "size-16", "sm:size-20",
    );
  });

  it("preserves explicitly configured indicator sizes", () => {
    render(<LoadingState indicatorClassName="size-8" />);

    const indicator = screen.getByRole("status").querySelector("span[aria-hidden]");

    expect(indicator).toHaveClass("size-8");
    expect(indicator).not.toHaveClass("size-16");
  });

  it("preserves an accessible label in skeleton mode", () => {
    render(<LoadingState variant="skeleton" label="Preparing content" />);
    expect(screen.getByText("Preparing content")).toHaveClass("sr-only");
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");
  });
});
