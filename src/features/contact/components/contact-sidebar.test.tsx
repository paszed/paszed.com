import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { getContact } from "@/content/contact";
import { ContactSidebar } from "./contact-sidebar";

describe("ContactSidebar", () => {
  it("expands and collapses supplementary route information", () => {
    const content = getContact("en");

    render(
      <ContactSidebar
        content={content}
        topic="technical"
        onChange={vi.fn()}
      />,
    );

    const toggle = screen.getByRole("button", {
      name: content.message.useThisFor,
    });

    const details = document.getElementById(
      toggle.getAttribute("aria-controls")!,
    );

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(details).toHaveClass("hidden", "lg:grid");

    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(details).not.toHaveClass("hidden");

    fireEvent.click(toggle);

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(details).toHaveClass("hidden");
  });
});
