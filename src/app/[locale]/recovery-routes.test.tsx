// @vitest-environment jsdom

import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import PageError from "./error";
import Loading from "./loading";
import NotFound from "./not-found";

vi.mock("@/hooks/use-connectivity", () => ({
  useConnectivity: () => true,
}));

describe("localized recovery routes", () => {
  it("connects the error screen to the Next.js reset callback", () => {
    const reset = vi.fn();
    const error = Object.assign(new Error("Internal failure"), {
      digest: "recovery-reference",
    });
    render(<PageError error={error} reset={reset} />);
    expect(screen.getByText(/recovery-reference/)).toBeInTheDocument();
    expect(screen.queryByText("Internal failure")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button"));
    expect(reset).toHaveBeenCalledTimes(1);
  });

  it("provides an accessible loading state", () => {
    render(<Loading />);
    expect(screen.getByRole("status")).toHaveAttribute("aria-busy", "true");
  });

  it("provides a home link for missing pages", () => {
    render(<NotFound />);
    expect(screen.getByText("404")).toBeInTheDocument();
    expect(screen.getByRole("link")).toHaveAttribute("href", "/");
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
