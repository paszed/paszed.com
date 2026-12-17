import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PageHeader } from "./page-header";

describe("PageHeader minimal presentation", () => {
  it("renders a standalone title without optional content", () => {
    const { container } = render(<PageHeader title="Standalone page" />);
    expect(screen.getByRole("heading", { level: 1 })).not.toHaveClass("mt-3");
    expect(container.querySelector("header")?.children).toHaveLength(1);
  });
});

it("renders supplementary header content", () => {
  render(<PageHeader title="Contact"><button type="button">Action</button></PageHeader>);
  expect(screen.getByRole("button", { name: "Action" })).toBeInTheDocument();
});
