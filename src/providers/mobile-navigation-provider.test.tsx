// @vitest-environment jsdom

import Link from "next/link";
import { useState, type ComponentProps, type ReactNode } from "react";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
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
  function setup(
    props: Omit<ComponentProps<typeof MobileNavigationProvider>, "children"> = {},
    headerClass?: string,
    submenu?: ReactNode,
  ) {
    const media = {
      matches: false,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    };
    vi.stubGlobal("matchMedia", vi.fn(() => media));
    vi.spyOn(HTMLElement.prototype, "getClientRects")
      .mockImplementation(function (this: HTMLElement) {
        return (this.hasAttribute("data-test-hidden") ? [] : [{}]) as unknown as DOMRectList;
      });

    const view = render(
      <MobileNavigationProvider {...props}>
        <div className="site-shell">
          <a className="site-skip-link" href="#main">Skip</a>
          <header className={headerClass}>
            <Link href="/excluded" tabIndex={-1}>Excluded</Link>
            <Link href="/">Home</Link>
            <Consumer />
            <button type="button" data-mobile-navigation-trigger>
              Menu trigger
            </button>
            <button type="button" disabled>Disabled</button>
            {submenu}
            <Link href="/contact">Contact</Link>
            <button type="button" data-test-hidden>Hidden control</button>
          </header>
          <main id="main" className="site-main" data-test-background>Main content</main>
          <footer data-site-footer>Footer content</footer>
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


  it("respects a keyboard event already handled by another control", () => {
    const { toggle } = setup();
    fireEvent.click(toggle);

    const event = new KeyboardEvent("keydown", {
      key: "Escape",
      cancelable: true,
    });

    event.preventDefault();
    fireEvent(window, event);

    expect(toggle).toHaveAttribute("aria-expanded", "true");
  });

  it("closes on browser history navigation", () => {
    const { toggle } = setup();
    fireEvent.click(toggle);
    fireEvent(window, new PopStateEvent("popstate"));
    expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  it("dismisses an expanded submenu before closing navigation", () => {
    function Submenu() {
      const [expanded, setExpanded] = useState(true);

      return (
        <nav id="mobile-navigation">
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="submenu"
            onClick={() => setExpanded(false)}
          >
            Submenu
          </button>
          <div id="submenu" hidden={!expanded} />
        </nav>
      );
    }

    const { toggle, trigger } = setup({}, undefined, <Submenu />);
    fireEvent.click(toggle);

    const submenu = screen.getByRole("button", { name: "Submenu" });

    fireEvent.keyDown(window, { key: "Escape" });

    expect(submenu).toHaveAttribute("aria-expanded", "false");
    expect(submenu).toHaveFocus();
    expect(toggle).toHaveAttribute("aria-expanded", "true");

    fireEvent.keyDown(window, { key: "Escape" });

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveFocus();
  });

  it("supports product-specific breakpoint and background settings", () => {
    const { toggle, main, footer, skip, media } = setup({
      desktopQuery: "(min-width: 80rem)",
      backgroundSelector: "[data-test-background]",
      managedHeaderSelector: ".managed-header",
    }, "managed-header");

    main.inert = false;
    footer.inert = false;
    skip.inert = false;

    fireEvent.click(toggle);

    expect(window.matchMedia).toHaveBeenCalledWith("(min-width: 80rem)");
    expect(main.inert).toBe(true);
    expect(footer.inert).toBe(false);
    expect(skip.inert).toBe(false);

    media.matches = true;

    act(() => media.addEventListener.mock.calls[0][1]());

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(main.inert).toBe(false);
  });

  it("preserves scroll locking without managing an unrelated header", () => {
    const { toggle, media, main } = setup({
      managedHeaderSelector: ".managed-header",
    });

    main.inert = false;

    fireEvent.click(toggle);

    expect(document.body.style.overflow).toBe("hidden");
    expect(main.inert).toBe(true);
    expect(media.addEventListener).not.toHaveBeenCalled();

    fireEvent.keyDown(window, { key: "Escape" });

    expect(toggle).toHaveAttribute("aria-expanded", "true");

    fireEvent.click(toggle);

    expect(main.inert).toBe(false);
    expect(document.body.style.overflow).toBe("");
  });

  it("supports a guarded provider without a public header", () => {
    const { unmount } = render(
      <MobileNavigationProvider managedHeaderSelector=".managed-header">
        <Consumer />
      </MobileNavigationProvider>,
    );

    const toggle = screen.getByRole("button");
    fireEvent.click(toggle);

    expect(document.body.style.overflow).toBe("hidden");

    unmount();

    expect(document.body.style.overflow).toBe("");
  });

  it("still handles Escape when matchMedia is unavailable", () => {
    const { toggle, trigger } = setup();
    vi.stubGlobal("matchMedia", undefined);

    fireEvent.click(toggle);
    fireEvent.keyDown(window, { key: "Escape" });

    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveFocus();
  });

});

afterEach(cleanup);
