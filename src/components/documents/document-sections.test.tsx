import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { DocumentSections } from "./document-sections";

afterEach(cleanup);

describe("DocumentSections", () => {
  it("renders every section in its original order", () => {
    const { container } = render(
      <DocumentSections sections={[
        { heading: "First section", text: ["First paragraph"] },
        { heading: "Second section", text: ["Second paragraph"] },
        { heading: "Third section", text: ["Third paragraph"] },
      ]} />,
    );

    expect(screen.getAllByRole("heading", { level: 2 }).map(
      (heading) => heading.textContent,
    )).toEqual([
      "First section",
      "Second section",
      "Third section",
    ]);

    expect(container.querySelectorAll("section")).toHaveLength(3);
  });

  it("renders all paragraphs without truncation", () => {
    const { container } = render(
      <DocumentSections sections={[
        {
          heading: "Subscription terms",
          text: ["Pricing", "Renewal", "Cancellation", "Refunds"],
        },
      ]} />,
    );

    expect(Array.from(container.querySelectorAll("p")).map(
      (paragraph) => paragraph.textContent,
    )).toEqual(["Pricing", "Renewal", "Cancellation", "Refunds"]);
  });

  it("renders bullet items as a semantic unordered list", () => {
    render(
      <DocumentSections sections={[
        {
          heading: "Information processed",
          text: ["We process the following information:"],
          bullets: ["Account identifiers", "Participation records"],
        },
      ]} />,
    );

    const list = screen.getByRole("list");

    expect(list.tagName).toBe("UL");
    expect(within(list).getAllByRole("listitem").map(
      (item) => item.textContent,
    )).toEqual([
      "Account identifiers",
      "Participation records",
    ]);
  });

  it("does not render a list when bullets are omitted", () => {
    render(
      <DocumentSections sections={[
        { heading: "Policy", text: ["Policy text"] },
      ]} />,
    );

    expect(screen.queryByRole("list")).toBeNull();
  });

  it("does not render an empty bullet list", () => {
    render(
      <DocumentSections sections={[
        { heading: "Policy", text: ["Policy text"], bullets: [] },
      ]} />,
    );

    expect(screen.queryByRole("list")).toBeNull();
  });

  it("supports sections containing only bullet items", () => {
    const { container } = render(
      <DocumentSections sections={[
        { heading: "Requirements", text: [], bullets: ["Requirement"] },
      ]} />,
    );

    expect(container.querySelectorAll("p")).toHaveLength(0);
    expect(screen.getByRole("listitem").textContent).toBe("Requirement");
  });

  it("renders no sections for an empty document", () => {
    const { container } = render(
      <DocumentSections sections={[]} />,
    );

    expect(container.childElementCount).toBe(0);
  });
});
