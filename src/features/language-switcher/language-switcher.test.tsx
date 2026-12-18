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
    const trigger = screen.getByRole("button", { name: "EN — Language: English" });

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).not.toHaveAttribute("aria-haspopup");
    expect(trigger.parentElement).toHaveAttribute("data-hydrated", "true");
    expect(container.querySelector("a")).not.toBeInTheDocument();
  });

  it("shows a locale label and notifies the mobile menu only on selection", () => {
    const onNavigate = vi.fn();
    render(<LanguageSwitcher onNavigate={onNavigate} />);
    const trigger = screen.getByRole("button", { name: "EN — Language: English" });

    expect(screen.getByText("EN")).not.toHaveClass("sr-only");
    fireEvent.click(trigger);
    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(onNavigate).not.toHaveBeenCalled();

    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole("link", { name: "Deutsch" }), { defaultPrevented: true });
    expect(onNavigate).toHaveBeenCalledTimes(1);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("opens the menu and identifies the current locale", () => {
    render(<LanguageSwitcher />);
    const trigger = screen.getByRole("button", { name: "EN — Language: English" });

    fireEvent.click(trigger);

    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "Deutsch" })).toHaveAttribute("href", "/de");
    expect(screen.getByRole("link", { name: "Magyar" })).toHaveAttribute("href", "/hu");
    expect(screen.getByRole("link", { name: "English" })).toHaveAttribute("aria-current", "page");
  });

  it("preserves the page when switching from German", () => {
    mocks.pathname = "/de/projects";
    render(<LanguageSwitcher />);

    fireEvent.click(screen.getByRole("button", { name: "DE — Sprache: Deutsch" }));

    expect(screen.getByRole("link", { name: "English" })).toHaveAttribute("href", "/projects");
    expect(screen.getByRole("link", { name: "Magyar" })).toHaveAttribute("href", "/hu/projects");
    expect(screen.getByRole("link", { name: "Deutsch" })).toHaveAttribute("aria-current", "page");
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
    const trigger = screen.getByRole("button", { name: "EN — Language: English" });

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    fireEvent.pointerDown(document.body);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("closes after selecting another language", () => {
    render(<LanguageSwitcher />);
    const trigger = screen.getByRole("button", { name: "EN — Language: English" });

    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole("link", { name: "Deutsch" }), { defaultPrevented: true });

    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("tracks the selected language and original path", () => {
    mocks.pathname = "/de/projects";
    render(<LanguageSwitcher />);

    fireEvent.click(screen.getByRole("button", { name: "DE — Sprache: Deutsch" }));
    fireEvent.click(screen.getByRole("link", { name: "Magyar" }), { defaultPrevented: true });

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

    const trigger = screen.getByRole("button", { name: "EN — Language: English" });
    fireEvent.click(trigger);

    expect(screen.getByRole("link", { name: "Deutsch" })).toHaveAttribute("href", "/de");
    expect(screen.getByRole("link", { name: "Magyar" })).toHaveAttribute("href", "/hu");
  });

  it("stays open when pointer-down occurs inside the switcher", () => {
    render(<LanguageSwitcher />);
    const trigger = screen.getByRole("button", { name: "EN — Language: English" });
    fireEvent.click(trigger);

    fireEvent.pointerDown(trigger);

    expect(trigger).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "Deutsch" })).toBeInTheDocument();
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
    const link = screen.getByRole("link", { name: "Deutsch" });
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
    act(() => screen.getByRole("link", { name: "Deutsch" }).focus());
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(trigger, { key: "Tab" });
    expect(trigger).toHaveAttribute("aria-expanded", "true");
  });

  it("dismisses when focus moves outside", () => {
    render(<><LanguageSwitcher /><button type="button">Outside</button></>);
    const trigger = screen.getByRole("button", { name: "EN — Language: English" });
    act(() => trigger.focus());
    fireEvent.click(trigger);
    act(() => screen.getByRole("button", { name: "Outside" }).focus());
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });

  it("keeps the menu usable when the browser reports a null focus target", () => {
    render(<LanguageSwitcher />);
    const trigger = screen.getByRole("button");
    fireEvent.click(trigger);
    fireEvent.blur(trigger, { relatedTarget: null });
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    fireEvent.pointerDown(document.body);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});


it("selects the current language without navigation or analytics", () => {
  mocks.pathname = "/";
  vi.mocked(track).mockClear();
  const onNavigate = vi.fn();

  render(<LanguageSwitcher onNavigate={onNavigate} />);
  const trigger = screen.getByRole("button", { name: "EN — Language: English" });

  fireEvent.click(trigger);
  expect(fireEvent.click(screen.getByRole("link", { name: "English" }))).toBe(false);

  expect(trigger).toHaveFocus();
  expect(trigger).toHaveAttribute("aria-expanded", "false");
  expect(onNavigate).not.toHaveBeenCalled();
  expect(track).not.toHaveBeenCalled();
});

it("preserves query parameters and fragments", () => {
  mocks.pathname = "/projects";
  window.history.replaceState(null, "", "/projects?view=all#section");

  render(<LanguageSwitcher />);
  fireEvent.click(screen.getByRole("button", { name: "EN — Language: English" }));

  expect(screen.getByRole("link", { name: "Deutsch" }))
    .toHaveAttribute("href", "/de/projects?view=all#section");

  window.history.replaceState(null, "", "/");
});
