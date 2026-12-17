import { fireEvent, render, screen } from "@testing-library/react";
import type { ComponentProps } from "react";
import { describe, expect, it, vi } from "vitest";
import { contactRoutes } from "@/config/contact";
import { ContactTopicSwitcher } from "./contact-topic-switcher";

const content = {
  message: { yourRoute: "Your route" },
  routes: Object.fromEntries(contactRoutes.map((route) => [
    route.value, { label: route.value },
  ])),
} as ComponentProps<typeof ContactTopicSwitcher>["content"];

describe("ContactTopicSwitcher keyboard safeguards", () => {
  it("does not intercept unrelated keys while open", () => {
    render(<ContactTopicSwitcher content={content} value={null} onChange={vi.fn()} />);
    const trigger = screen.getByRole("button");
    fireEvent.click(trigger);
    expect(fireEvent.keyDown(trigger, { key: "Tab" })).toBe(true);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  it("handles keyboard navigation safely when options are unavailable", () => {
    const onChange = vi.fn();
    render(<ContactTopicSwitcher content={content} value={null} onChange={onChange} />);
    const trigger = screen.getByRole("button");
    fireEvent.click(trigger);
    const root = trigger.parentElement!;
    const query = vi.spyOn(root, "querySelectorAll").mockReturnValue(document.querySelectorAll("[data-nonexistent-option]"));
    try {
      trigger.focus();
      expect(fireEvent.keyDown(trigger, { key: "ArrowDown" })).toBe(false);
      expect(trigger).toHaveFocus();
      expect(trigger).toHaveAttribute("aria-expanded", "true");
      expect(onChange).not.toHaveBeenCalled();
    } finally {
      query.mockRestore();
    }
  });
});
