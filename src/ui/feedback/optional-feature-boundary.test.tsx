import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { OptionalFeatureBoundary } from "./optional-feature-boundary";

function BrokenFeature(): never {
  throw new Error("Optional feature unavailable");
}

describe("OptionalFeatureBoundary", () => {
  it("renders healthy features normally", () => {
    render(
      <OptionalFeatureBoundary>
        <span>Healthy feature</span>
      </OptionalFeatureBoundary>,
    );
    expect(screen.getByText("Healthy feature")).toBeInTheDocument();
  });

  it.each([false, true])("isolates failures with fallback: %s", (fallback) => {
    const log = vi.spyOn(console, "error").mockImplementation(() => {});

    try {
      render(
        <>
          <main>Core website</main>
          <OptionalFeatureBoundary fallback={fallback ? <span>Unavailable</span> : undefined}>
            <BrokenFeature />
          </OptionalFeatureBoundary>
          <footer>Contact information</footer>
        </>,
      );

      expect(screen.getByText("Core website")).toBeInTheDocument();
      expect(screen.getByText("Contact information")).toBeInTheDocument();

      if (fallback) {
        expect(screen.getByText("Unavailable")).toBeInTheDocument();
      } else {
        expect(screen.queryByText("Unavailable")).not.toBeInTheDocument();
      }
    } finally {
      log.mockRestore();
    }
  });
});
