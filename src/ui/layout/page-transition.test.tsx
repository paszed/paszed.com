// @vitest-environment jsdom

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PageTransition } from "./page-transition";

describe("PageTransition", () => {
  it("preserves page content inside the motion wrapper", () => {
    render(<PageTransition><h1>Page content</h1></PageTransition>);
    const heading = screen.getByRole("heading", { name: "Page content" });
    expect(heading.parentElement).toHaveClass("motion-page");
  });
});
