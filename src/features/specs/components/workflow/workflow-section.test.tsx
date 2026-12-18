import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { WorkflowSection } from "./workflow-section";

describe("WorkflowSection", () => {
  it("renders every workflow item in an ordered list", () => {
    const { container } = render(
      <WorkflowSection workflow={{
        eyebrow: "How I work",
        title: "A deliberate workflow",
        items: ["Research the problem.", "Build the solution.", "Verify the result."],
      }} />,
    );

    expect(screen.getByText("How I work")).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 2, name: "A deliberate workflow" })).toBeInTheDocument();
    expect(screen.getByText("Research the problem.")).toBeInTheDocument();
    expect(screen.getByText("Build the solution.")).toBeInTheDocument();
    expect(screen.getByText("Verify the result.")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);

    for (const [index, item] of screen.getAllByRole("listitem").entries()) {
      expect(item).toHaveAttribute("data-motion-reveal", "item");
      expect(item).toHaveTextContent(String(index + 1).padStart(2, "0"));
    }
    expect(container.querySelector("h2")).toHaveClass("font-editorial");
  });

  it("handles a single-word title and an empty item list", () => {
    const { container } = render(
      <WorkflowSection workflow={{ eyebrow: "Process", title: "Execution", items: [] }} />,
    );
    expect(screen.getByRole("heading", { name: "Execution" })).toBeInTheDocument();
    expect(screen.queryAllByRole("listitem")).toHaveLength(0);
    expect(container.querySelectorAll("section p")).toHaveLength(1);
  });
});
