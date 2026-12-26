// @vitest-environment jsdom

import Link from "next/link";
import { FileText } from "lucide-react";
import { fireEvent, render, screen, within } from "@testing-library/react";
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

    const nav = within(screen.getByRole("complementary")).getByRole(
      "navigation",
      { name: "Legal navigation" },
    );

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

    expect(within(screen.getByRole("complementary")).getByRole("link", {
      name: "Privacy",
    })).toHaveClass("custom-active");

    expect(within(screen.getByRole("complementary")).getByRole("link", {
      name: "Terms",
    })).toHaveClass("custom-inactive");

    expect(document.querySelector(".custom-surface")).toBeInTheDocument();
  });

  it("renders a collapsed mobile selector with the current document", () => {
    render(<DocumentShellView {...props} />);

    const trigger = screen.getByTestId("mobile-document-trigger");
    const disclosure = document.getElementById(trigger.getAttribute("aria-controls")!)!;

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(disclosure).not.toBeVisible();
    expect(trigger).toHaveTextContent("Documents");
    expect(trigger).toHaveTextContent("Privacy");

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(disclosure).toBeVisible();

    const nav = disclosure;

    expect(within(nav).getByRole("link", {
      name: "Privacy",
    })).toHaveAttribute("aria-current", "page");

    expect(within(nav).getByRole("link", {
      name: "Terms",
    })).not.toHaveAttribute("aria-current");

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(disclosure).not.toBeVisible();
  });

  it("closes mobile navigation on Escape and restores focus", () => {
    render(<DocumentShellView {...props} />);

    const trigger = screen.getByTestId("mobile-document-trigger");
    const disclosure = document.getElementById(trigger.getAttribute("aria-controls")!)!;

    fireEvent.click(trigger);

    const link = within(disclosure).getByRole("link", {
      name: "Terms",
    });

    link.focus();
    fireEvent.keyDown(link, { key: "Escape" });

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(disclosure).not.toBeVisible();
    expect(trigger).toHaveFocus();
  });

  it("closes mobile navigation after selecting a document", () => {
    render(<DocumentShellView {...props} />);

    const trigger = screen.getByTestId("mobile-document-trigger");
    const disclosure = document.getElementById(trigger.getAttribute("aria-controls")!)!;

    fireEvent.click(trigger);

    fireEvent.click(within(disclosure).getByRole("link", {
      name: "Privacy",
    }));

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(disclosure).not.toBeVisible();
  });

  it("dismisses the mobile switcher on outside pointer interaction", () => {
    render(<DocumentShellView {...props} />);
    const trigger = screen.getByTestId("mobile-document-trigger");

    fireEvent.click(trigger);
    fireEvent.pointerDown(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    fireEvent.pointerDown(document.body);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("dismisses the switcher when focus moves outside", () => {
    render(<DocumentShellView {...props} />);
    const trigger = screen.getByTestId("mobile-document-trigger");

    fireEvent.click(trigger);
    fireEvent.blur(trigger, { relatedTarget: null });
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    fireEvent.blur(trigger, { relatedTarget: document.body });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps the switcher open during internal interaction", () => {
    render(<DocumentShellView {...props} />);
    const trigger = screen.getByTestId("mobile-document-trigger");

    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(trigger);
    const menu = document.getElementById(trigger.getAttribute("aria-controls")!)!;
    const link = within(menu).getByRole("link", { name: "Terms" });

    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    fireEvent.blur(trigger, { relatedTarget: link });
    fireEvent.click(menu);

    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  it("resets mobile navigation when the current document changes", () => {
    const { rerender } = render(<DocumentShellView {...props} />);

    fireEvent.click(screen.getByTestId("mobile-document-trigger"));

    rerender(<DocumentShellView {...props} current="/terms" />);

    const trigger = screen.getByTestId("mobile-document-trigger");

    expect(trigger).toHaveTextContent("Terms");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("supports documents outside the navigation directory", () => {
    render(<DocumentShellView {...props} current="/other" />);

    expect(document.querySelector("[aria-current]")).toBeNull();
    expect(screen.getByRole("heading", { level: 1 })).toBeVisible();
  });
});
