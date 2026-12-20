// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Container } from "./container";

afterEach(cleanup);

describe("Container", () => {
  it("uses responsive geometry and safe-area tokens", () => {
    render(<Container>Content</Container>);

    const element = screen.getByText("Content");

    expect([...element.classList]).toEqual(expect.arrayContaining([
      "mx-auto",
      "w-full",
      "min-w-0",
      "max-w-[var(--site-container-width)]",
      "pl-[max(var(--site-gutter),var(--site-safe-left))]",
      "pr-[max(var(--site-gutter),var(--site-safe-right))]",
    ]));
  });

  it("forwards attributes and preserves nested content", () => {
    render(
      <Container
        id="main-content"
        role="region"
        aria-label="Content"
        className="custom-container"
      >
        <button>Continue</button>
      </Container>,
    );

    const element = screen.getByRole("region", { name: "Content" });

    expect(element.id).toBe("main-content");
    expect(element.classList.contains("custom-container")).toBe(true);
    expect(element.contains(screen.getByRole("button"))).toBe(true);
  });

  it("accepts explicit width overrides", () => {
    render(<Container className="max-w-none">Wide content</Container>);

    const element = screen.getByText("Wide content");

    expect(element.classList.contains("max-w-none")).toBe(true);
    expect(element.classList.contains("max-w-[var(--site-container-width)]")).toBe(false);
  });
});
