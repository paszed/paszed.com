// @vitest-environment jsdom

import Link from "next/link";
import { FileText, Shield } from "lucide-react";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DocumentDirectoryView } from "./document-directory-view";

const props = {
  title: "Legal documents",
  description: "Browse our documents.",
  LinkComponent: Link,
  entries: [
    {
      href: "/privacy",
      title: "Privacy policy",
      description: "How information is handled.",
      icon: Shield,
    },
    {
      href: "/terms",
      title: "Terms",
      description: "Conditions of use.",
      icon: FileText,
    },
  ],
};

describe("DocumentDirectoryView", () => {
  it("renders accessible directory entries and decorative icons", () => {
    render(<DocumentDirectoryView {...props} />);

    const nav = screen.getByRole("navigation", {
      name: "Legal documents",
    });

    expect(screen.getByRole("heading", {
      name: "Legal documents",
      level: 2,
    })).toBeVisible();

    expect(screen.getByText("Browse our documents.")).toBeVisible();

    const links = within(nav).getAllByRole("link");

    expect(links).toHaveLength(2);
    expect(links[0]).toHaveAttribute("href", "/privacy");
    expect(links[1]).toHaveAttribute("href", "/terms");
    expect(links[0]).toHaveTextContent("How information is handled.");
    expect(nav.querySelectorAll("svg[aria-hidden=true]")).toHaveLength(4);
  });

  it("supports product-specific surface styling", () => {
    const { container } = render(
      <DocumentDirectoryView
        {...props}
        hoverClassName="custom-hover"
        iconBackgroundClassName="custom-background"
      />,
    );

    expect(screen.getByRole("link", {
      name: /Privacy policy/,
    })).toHaveClass("custom-hover");

    expect(container.querySelectorAll(".custom-background")).toHaveLength(2);
  });
});
