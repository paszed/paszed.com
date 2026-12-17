// @vitest-environment jsdom

import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { getContact } from "@/content/contact";
import { ContactTopicSwitcher } from "./contact-topic-switcher";

const content = getContact("en");
const label = content.message.yourRoute;

function setup() {
  const onChange = vi.fn();
  render(<>
    <ContactTopicSwitcher content={content} value="general" onChange={onChange} />
    <button type="button">Outside</button>
  </>);
  const trigger = screen.getByRole("button", {
    name: `${label}: ${content.routes.general.label}`,
  });
  return { trigger, onChange };
}

function options() {
  return within(screen.getByRole("group", { name: label })).getAllByRole("button");
}

describe("ContactTopicSwitcher", () => {
  it("opens and closes through the trigger", () => {
    const { trigger } = setup();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(options()).toHaveLength(4);
    expect(screen.getByRole("button", { name: content.routes.general.label }))
      .toHaveAttribute("aria-pressed", "true");
    fireEvent.click(trigger);
    expect(screen.queryByRole("group")).not.toBeInTheDocument();
  });

  it("selects a topic and restores trigger focus", () => {
    const { trigger, onChange } = setup();
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole("button", { name: content.routes.technical.label }));
    expect(onChange).toHaveBeenCalledExactlyOnceWith("technical");
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("supports arrow navigation with wrapping", () => {
    const { trigger } = setup();
    act(() => trigger.focus());
    fireEvent.click(trigger);
    const items = options();
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    expect(items[0]).toHaveFocus();
    fireEvent.keyDown(items[0], { key: "ArrowUp" });
    expect(items[3]).toHaveFocus();
    fireEvent.keyDown(items[3], { key: "ArrowDown" });
    expect(items[0]).toHaveFocus();
    fireEvent.keyDown(items[0], { key: "ArrowDown" });
    expect(items[1]).toHaveFocus();
  });

  it("supports upward navigation directly from the trigger", () => {
    const { trigger } = setup();
    act(() => trigger.focus());
    fireEvent.click(trigger);
    fireEvent.keyDown(trigger, { key: "ArrowUp" });
    expect(options()[3]).toHaveFocus();
  });

  it("supports Home and End", () => {
    const { trigger } = setup();
    fireEvent.click(trigger);
    const items = options();
    fireEvent.keyDown(trigger, { key: "End" });
    expect(items[3]).toHaveFocus();
    fireEvent.keyDown(items[3], { key: "Home" });
    expect(items[0]).toHaveFocus();
  });

  it("dismisses on Escape without changing the topic", () => {
    const { trigger, onChange } = setup();
    fireEvent.click(trigger);
    fireEvent.keyDown(trigger, { key: "ArrowDown" });
    fireEvent.keyDown(options()[0], { key: "Escape" });
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("ignores internal pointer events and dismisses outside events", () => {
    const { trigger } = setup();
    fireEvent.click(trigger);
    fireEvent.pointerDown(options()[0]);
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    fireEvent.pointerDown(screen.getByRole("button", { name: "Outside" }));
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("dismisses when focus leaves the switcher", () => {
    const { trigger } = setup();
    act(() => trigger.focus());
    fireEvent.click(trigger);
    act(() => screen.getByRole("button", { name: "Outside" }).focus());
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("defaults to general correspondence without a selected topic", () => {
    render(<ContactTopicSwitcher content={content} value={null} onChange={vi.fn()} />);
    expect(screen.getByRole("button", {
      name: `${label}: ${content.routes.general.label}`,
    })).toBeInTheDocument();
  });
});
