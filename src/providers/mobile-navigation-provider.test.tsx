import Link from "next/link";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  MobileNavigationProvider,
  useMobileNavigation,
} from "./mobile-navigation-provider";

function Consumer() {
  const { isMobileNavigationOpen, setIsMobileNavigationOpen } = useMobileNavigation();

  return (
    <button
      type="button"
      aria-expanded={isMobileNavigationOpen}
      onClick={() => setIsMobileNavigationOpen(!isMobileNavigationOpen)}
    >
      Toggle navigation
    </button>
  );
}

describe("MobileNavigationProvider", () => {
  afterEach(() => {
    document.body.style.overflow = "";
    vi.restoreAllMocks();
  });

  it("throws when the hook is used outside its provider", () => {
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});

    expect(() => render(<Consumer />)).toThrow(
      "useMobileNavigation must be used within a MobileNavigationProvider.",
    );

    consoleError.mockRestore();
  });

  it("toggles navigation and restores the previous overflow value", () => {
    document.body.style.overflow = "scroll";

    const view = render(
      <MobileNavigationProvider>
        <Consumer />
      </MobileNavigationProvider>,
    );

    const toggle = screen.getByRole("button", { name: "Toggle navigation" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(document.body.style.overflow).toBe("scroll");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(document.body.style.overflow).toBe("hidden");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(document.body.style.overflow).toBe("scroll");

    view.unmount();
    expect(document.body.style.overflow).toBe("scroll");
  });
});

describe("Mobile navigation accessibility", () => {
  function setup() {
    const media = {
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    };
    vi.stubGlobal("matchMedia", vi.fn(() => media));
    vi.spyOn(HTMLElement.prototype, "getClientRects")
      .mockReturnValue([{}] as unknown as DOMRectList);

    const view = render(
      <MobileNavigationProvider>
        <div className="site-shell">
          <a className="site-skip-link" href="#main">Skip</a>
          <header>
            <Link href="/">Home</Link>
            <Consumer />
            <button type="button" data-analytics-id="navbar.mobile.menu-toggle">
              Menu trigger
            </button>
            <button type="button" disabled>Disabled</button>
            <Link href="/contact">Contact</Link>
          </header>
          <main id="main" className="site-main">Main content</main>
          <footer>Footer content</footer>
        </div>
      </MobileNavigationProvider>,
    );

    const toggle = screen.getByRole("button", { name: "Toggle navigation" });
    const trigger = screen.getByRole("button", { name: "Menu trigger" });
    const main = view.container.querySelector<HTMLElement>("main")!;
    const footer = view.container.querySelector<HTMLElement>("footer")!;
    const skip = view.container.querySelector<HTMLElement>(".site-skip-link")!;
    return { ...view, media, toggle, trigger, main, footer, skip };
  }

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    document.body.style.overflow = "";
  });

  it("isolates background content and restores its previous state", () => {
    const { toggle, main, footer, skip } = setup();
    main.inert = false;
    footer.inert = true;
    skip.inert = false;
    fireEvent.click(toggle);
    expect(main.inert).toBe(true);
    expect(footer.inert).toBe(true);
    expect(skip.inert).toBe(true);
    fireEvent.click(toggle);
    expect(main.inert).toBe(false);
    expect(footer.inert).toBe(true);
    expect(skip.inert).toBe(false);
  });

  it("dismisses on Escape and restores trigger focus", () => {
    const { toggle, trigger } = setup();
    fireEvent.click(toggle);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveFocus();
  });

  it("wraps keyboard focus in both directions", () => {
    const { toggle } = setup();
    fireEvent.click(toggle);
    const first = screen.getByRole("link", { name: "Home" });
    const last = screen.getByRole("link", { name: "Contact" });
    first.focus();
    fireEvent.keyDown(window, { key: "Tab", shiftKey: true });
    expect(last).toHaveFocus();
    fireEvent.keyDown(window, { key: "Tab" });
    expect(first).toHaveFocus();
  });

  it("does not intercept ordinary navigation keys", () => {
    const { toggle, trigger } = setup();
    fireEvent.click(toggle);
    trigger.focus();
    expect(fireEvent.keyDown(window, { key: "Enter" })).toBe(true);
    expect(fireEvent.keyDown(window, { key: "Tab" })).toBe(true);
    expect(fireEvent.keyDown(window, { key: "Tab", shiftKey: true })).toBe(true);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
  });

  it("closes immediately when opened at desktop width", () => {
    const { toggle, media } = setup();
    media.matches = true;
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(document.body.style.overflow).not.toBe("hidden");
  });

  it("restores the document and removes listeners on unmount", () => {
    const { toggle, media, main, unmount } = setup();
    main.inert = false;
    document.body.style.overflow = "scroll";
    fireEvent.click(toggle);
    const listener = media.addEventListener.mock.calls[0][1];
    unmount();
    expect(main.inert).toBe(false);
    expect(document.body.style.overflow).toBe("scroll");
    expect(media.removeEventListener).toHaveBeenCalledWith("change", listener);
  });

  it("handles Escape without a dedicated menu trigger", () => {
    render(<MobileNavigationProvider><Consumer /></MobileNavigationProvider>);
    const toggle = screen.getByRole("button");
    fireEvent.click(toggle);
    fireEvent.keyDown(window, { key: "Tab" });
    fireEvent.keyDown(window, { key: "Escape" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });
});
