// @vitest-environment jsdom

import Link from "next/link";
import { FileText } from "lucide-react";
import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DocumentShellView } from "./document-shell-view";

const props = {
  title: "Privacy policy",
  description: "How information is handled.",
  current: "/privacy",
  homeHref: "/",
  icon: FileText,
  pages: [
    { href: "/privacy", label: "Privacy" },
    { href: "/terms", label: "Terms" },
  ],
  shell: {
    eyebrow: "Legal",
    documents: "Documents",
    navigationLabel: "Legal navigation",
    footer: "Legal footer",
    backToWebsite: "Back to website",
  },
  brand: <span>Brand</span>,
  LinkComponent: Link,
  copyright: "Example",
  children: <p>Document content</p>,
};

describe("DocumentShellView", () => {
  it("renders accessible landmarks, document navigation and content", () => {
    render(
      <DocumentShellView
        {...props}
        cookiePreferences={<button>Cookie preferences</button>}
      />,
    );

    const main = screen.getByRole("main");
    const header = screen.getByRole("banner");
    const footer = screen.getByRole("contentinfo");

    expect(main).toHaveAttribute("id", "main-content");
    expect(main).not.toContainElement(header);
    expect(main).not.toContainElement(footer);

    const nav = screen.getByRole("navigation", { name: "Legal navigation" });

    expect(within(nav).getByRole("link", {
      name: "Privacy",
    })).toHaveAttribute("aria-current", "page");

    expect(within(nav).getByRole("link", {
      name: "Terms",
    })).not.toHaveAttribute("aria-current");

    expect(screen.getByRole("heading", {
      name: "Privacy policy",
      level: 1,
    })).toBeVisible();

    expect(screen.getByText("Document content")).toBeVisible();
    expect(within(footer).getByRole("button")).toBeVisible();
    expect(within(footer).getByText(/Example/)).toBeVisible();
  });

  it("supports product-specific navigation and styling", () => {
    render(
      <DocumentShellView
        {...props}
        eyebrowHref="/documents"
        surfaceClassName="custom-surface"
        headingClassName="custom-heading"
        activePageClassName="custom-active"
        inactivePageClassName="custom-inactive"
      />,
    );

    expect(screen.getByRole("link", {
      name: "Legal",
    })).toHaveAttribute("href", "/documents");

    expect(screen.getByRole("heading", {
      level: 1,
    })).toHaveClass("custom-heading");

    expect(screen.getByRole("link", {
      name: "Privacy",
    })).toHaveClass("custom-active");

    expect(screen.getByRole("link", {
      name: "Terms",
    })).toHaveClass("custom-inactive");

    expect(document.querySelector(".custom-surface")).toBeInTheDocument();
  });

  it("supports documents outside the navigation directory", () => {
    render(<DocumentShellView {...props} current="/other" />);

    expect(document.querySelector("[aria-current]")).toBeNull();
    expect(screen.getByRole("heading", { level: 1 })).toBeVisible();
  });
});
