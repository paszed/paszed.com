import { renderToStaticMarkup } from "react-dom/server";
import { track } from "@/analytics";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LanguageSwitcher } from "./language-switcher";

const mocks = vi.hoisted(() => ({ pathname: "/" as string | null }));

vi.mock("next/navigation", () => ({
  usePathname: () => mocks.pathname,
}));

vi.mock("@/analytics", () => ({
  track: vi.fn().mockResolvedValue(undefined),
}));

describe("LanguageSwitcher", () => {
  beforeEach(() => {
    mocks.pathname = "/";
  });

  it("renders the current locale and starts closed", () => {
    const { container } = render(<LanguageSwitcher />);
    const trigger = screen.getByRole("button", { name: /EN$/ });

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).not.toHaveAttribute("aria-haspopup");
    expect(trigger.parentElement).toHaveAttribute("data-hydrated", "true");
    expect(container.querySelector("a")).not.toBeInTheDocument();
  });

  it("shows a locale label and notifies the mobile menu only on selection", () => {
    const onNavigate = vi.fn();
    render(<LanguageSwitcher showLabel onNavigate={onNavigate} />);
    const trigger = screen.getByRole("button", { name: /EN$/ });

    expect(screen.getByText("EN")).not.toHaveClass("sr-only");
    fireEvent.click(trigger);
    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(onNavigate).not.toHaveBeenCalled();

    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole("link", { name: /DE$/ }), { defaultPrevented: true });
    expect(onNavigate).toHaveBeenCalledTimes(1);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("opens the menu and links to the other locales", () => {
    render(<LanguageSwitcher />);
    const trigger = screen.getByRole("button", { name: /EN$/ });

    fireEvent.click(trigger);

    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: /DE$/ })).toHaveAttribute("href", "/de");
    expect(screen.getByRole("link", { name: /HU$/ })).toHaveAttribute("href", "/hu");
    expect(screen.queryByRole("link", { name: /EN$/ })).not.toBeInTheDocument();
  });

  it("preserves the page when switching from German", () => {
    mocks.pathname = "/de/projects";
    render(<LanguageSwitcher />);

    fireEvent.click(screen.getByRole("button", { name: /DE$/ }));

    expect(screen.getByRole("link", { name: /EN$/ })).toHaveAttribute("href", "/projects");
    expect(screen.getByRole("link", { name: /HU$/ })).toHaveAttribute("href", "/hu/projects");
    expect(screen.queryByRole("link", { name: /DE$/ })).not.toBeInTheDocument();
  });

  it("opens and closes through explicit activation", () => {
    render(<LanguageSwitcher />);
    const trigger = screen.getByRole("button");

    fireEvent.focus(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    fireEvent.mouseLeave(trigger.parentElement!);
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("closes when clicking outside the switcher", () => {
    render(<LanguageSwitcher />);
    const trigger = screen.getByRole("button", { name: /EN$/ });

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    fireEvent.pointerDown(document.body);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("closes after selecting another language", () => {
    render(<LanguageSwitcher />);
    const trigger = screen.getByRole("button", { name: /EN$/ });

    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole("link", { name: /DE$/ }), { defaultPrevented: true });

    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("tracks the selected language and original path", () => {
    mocks.pathname = "/de/projects";
    render(<LanguageSwitcher />);

    fireEvent.click(screen.getByRole("button", { name: /DE$/ }));
    fireEvent.click(screen.getByRole("link", { name: /HU$/ }), { defaultPrevented: true });

    expect(track).toHaveBeenCalledWith({
      type: "language_change",
      path: "/hu/projects",
      previousPath: "/de/projects",
      context: {
        metadata: {
          fromLocale: "de",
          toLocale: "hu",
        },
      },
    });
  });

  it("uses the homepage when Next.js returns a null pathname", () => {
    mocks.pathname = null;
    render(<LanguageSwitcher />);

    const trigger = screen.getByRole("button", { name: /EN$/ });
    fireEvent.click(trigger);

    expect(screen.getByRole("link", { name: /DE$/ })).toHaveAttribute("href", "/de");
    expect(screen.getByRole("link", { name: /HU$/ })).toHaveAttribute("href", "/hu");
  });

  it("stays open when pointer-down occurs inside the switcher", () => {
    render(<LanguageSwitcher />);
    const trigger = screen.getByRole("button", { name: /EN$/ });
    fireEvent.click(trigger);

    fireEvent.pointerDown(trigger);

    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: /DE$/ })).toBeInTheDocument();
  });
});

describe("LanguageSwitcher keyboard and hydration behavior", () => {
  beforeEach(() => {
    mocks.pathname = "/";
  });

  it("renders a closed switcher before hydration", () => {
    const markup = renderToStaticMarkup(<LanguageSwitcher />);
    expect(markup).toContain("aria-expanded=\"false\"");
    expect(markup).not.toContain("data-hydrated");
  });

  it("dismisses on Escape and restores trigger focus", () => {
    render(<LanguageSwitcher />);
    const trigger = screen.getByRole("button");
    fireEvent.click(trigger);
    const link = screen.getByRole("link", { name: /DE$/ });
    act(() => link.focus());
    fireEvent.keyDown(link, { key: "Escape" });
    expect(trigger).toHaveFocus();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("does not intercept Escape when already closed", () => {
    render(<LanguageSwitcher />);
    const trigger = screen.getByRole("button");
    expect(fireEvent.keyDown(trigger, { key: "Escape" })).toBe(true);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps the menu open when focus moves within it", () => {
    render(<LanguageSwitcher />);
    const trigger = screen.getByRole("button");
    act(() => trigger.focus());
    fireEvent.click(trigger);
    act(() => screen.getByRole("link", { name: /DE$/ }).focus());
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(trigger, { key: "Tab" });
    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  it("dismisses when focus moves outside", () => {
    render(<><LanguageSwitcher /><button type="button">Outside</button></>);
    const trigger = screen.getByRole("button", { name: /EN$/ });
    act(() => trigger.focus());
    fireEvent.click(trigger);
    act(() => screen.getByRole("button", { name: "Outside" }).focus());
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("dismisses when focus leaves the document", () => {
    render(<LanguageSwitcher />);
    const trigger = screen.getByRole("button");
    fireEvent.click(trigger);
    fireEvent.blur(trigger, { relatedTarget: null });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});
