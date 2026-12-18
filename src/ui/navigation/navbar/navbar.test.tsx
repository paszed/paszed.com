import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { navigation } from "@/config/navigation";
import { localizePath } from "@/i18n";
import { getFooter } from "@/content/footer";
import { getNavigation } from "@/content/navigation";
import { MobileNavigationProvider } from "@/providers/mobile-navigation-provider";
import { Navbar } from "./navbar";

// Prevent jsdom from attempting document navigation after link clicks.
document.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest("a")) {
    event.preventDefault();
  }
});

const mocks = vi.hoisted(() => ({ pathname: "/en/projects" }));

vi.mock("next/navigation", () => ({
  usePathname: () => mocks.pathname,
}));

vi.mock("@/features/language-switcher", () => ({
  LanguageSwitcher: ({ onNavigate }: { onNavigate?: () => void }) => (
    <button type="button" data-testid="language-switcher" onClick={onNavigate}>Language</button>
  ),
}));

vi.mock("@/ui/primitives/theme-toggle", () => ({
  ThemeToggle: () => <span data-testid="theme-toggle" />,
}));

function renderNavbar(pathname = "/en/projects") {
  mocks.pathname = pathname;
  return render(
    <MobileNavigationProvider>
      <Navbar />
    </MobileNavigationProvider>,
  );
}

describe("Navbar", () => {
  beforeEach(() => {
    mocks.pathname = "/en/projects";
    document.body.style.overflow = "";
  });

  afterEach(() => {
    document.body.style.overflow = "";
  });

  it.each(["en", "de", "hu"] as const)(
    "renders localized desktop navigation for %s",
    (locale) => {
      renderNavbar(`/${locale}/projects`);
      const content = getNavigation(locale);
      const desktop = screen.getByRole("navigation", {
        name: content.accessibility.primaryNavigation,
      });

      expect(screen.getByRole("link", { name: "Paszed home" })).toHaveAttribute(
        "href",
        localizePath("/", locale),
      );

      for (const item of navigation) {
        const link = within(desktop).getByRole("link", {
          name: content.items[item.id].label,
        });
        expect(link).toHaveAttribute("href", localizePath(item.href, locale));
        expect(link).toHaveAttribute(
          "data-analytics-id",
          `navbar.desktop.${item.id}`,
        );
      }

      expect(screen.getByRole("link", {
        name: content.actions.contactShort,
      })).toHaveAttribute("href", localizePath("/contact", locale));
      expect(screen.queryByTestId("language-switcher")).not.toBeInTheDocument();
      expect(screen.queryByTestId("theme-toggle")).not.toBeInTheDocument();
    },
  );

  it("opens and closes the mobile menu and restores body scrolling", () => {
    renderNavbar();
    const trigger = screen.getByRole("button", { name: "Open navigation" });

    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.getAllByRole("navigation")).toHaveLength(1);

    fireEvent.click(trigger);

    const close = screen.getByRole("button", { name: "Close navigation" });
    expect(close).toHaveAttribute("aria-expanded", "true");
    expect(document.body.style.overflow).toBe("hidden");
    expect(screen.getAllByRole("navigation")).toHaveLength(2);
    expect(close).toHaveAttribute("aria-controls", "mobile-navigation");
    expect(screen.getByTestId("language-switcher")).toBeInTheDocument();
    expect(screen.getByTestId("theme-toggle")).toBeInTheDocument();

    fireEvent.click(close);

    expect(screen.queryByTestId("language-switcher")).not.toBeInTheDocument();
    expect(screen.queryByTestId("theme-toggle")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open navigation" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    expect(screen.getAllByRole("navigation")).toHaveLength(1);
    expect(document.body.style.overflow).toBe("");
  });

  it.each(["en", "de", "hu"] as const)(
    "renders localized mobile links and closes after selecting one for %s",
    (locale) => {
      renderNavbar(`/${locale}/about`);
      fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));

      const content = getNavigation(locale);
      const mobile = screen.getAllByRole("navigation", {
        name: content.accessibility.primaryNavigation,
      })[1];

      for (const item of navigation) {
        const link = within(mobile).getByRole("link", {
          name: content.items[item.id].label,
        });
        expect(link).toHaveAttribute("href", localizePath(item.href, locale));
        expect(link).toHaveAttribute(
          "data-analytics-id",
          `navbar.mobile.${item.id}`,
        );
      }

      expect(within(mobile).getByRole("group", {
        name: getFooter(locale).preferencesLabel,
      })).toBeInTheDocument();
      expect(within(mobile).getByRole("link", {
        name: content.items.about.label,
      })).toHaveAttribute("aria-current", "page");
      expect(within(mobile).getByRole("link", {
        name: content.items.projects.label,
      })).not.toHaveAttribute("aria-current");

      const contact = within(mobile).getByRole("link", {
        name: content.actions.contact,
      });
      expect(contact).toHaveAttribute("href", localizePath("/contact", locale));
      expect(contact).toHaveAttribute(
        "data-analytics-id",
        "navbar.mobile.contact",
      );

      fireEvent.click(within(mobile).getByRole("link", {
        name: content.items.projects.label,
      }));

      expect(screen.getAllByRole("navigation")).toHaveLength(1);
      expect(document.body.style.overflow).toBe("");
    },
  );

  it.each(["/projects", "/en/projects/example", "/de/projects/example"])(
    "highlights the current mobile section at %s",
    (pathname) => {
      renderNavbar(pathname);
      fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));

      const mobile = document.getElementById("mobile-navigation")!;
      const locale = pathname.startsWith("/de/") ? "de" : "en";
      expect(within(mobile).getByRole("link", {
        name: getNavigation(locale).items.projects.label,
      })).toHaveAttribute("aria-current", "page");
    },
  );

  it("closes the mobile menu when a language is selected", () => {
    renderNavbar();
    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    fireEvent.click(screen.getByTestId("language-switcher"));

    expect(screen.getAllByRole("navigation")).toHaveLength(1);
    expect(document.body.style.overflow).toBe("");
  });

  it("dismisses mobile navigation when tapping the backdrop", () => {
    renderNavbar();

    fireEvent.click(screen.getByRole("button", {
      name: "Open navigation",
    }));

    expect(document.body.style.overflow).toBe("hidden");

    fireEvent.pointerDown(screen.getByTestId("mobile-navigation-backdrop"));

    expect(screen.queryByTestId("mobile-navigation-backdrop")).not.toBeInTheDocument();
    expect(screen.getAllByRole("navigation")).toHaveLength(1);
    expect(document.body.style.overflow).toBe("");
    expect(screen.getByRole("button", {
      name: "Open navigation",
    })).toHaveAttribute("aria-expanded", "false");
  });

  it("closes the mobile menu after selecting contact", () => {
    renderNavbar();
    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));

    fireEvent.click(screen.getByRole("link", {
      name: getNavigation("en").actions.contact,
    }));

    expect(screen.getAllByRole("navigation")).toHaveLength(1);
    expect(document.body.style.overflow).toBe("");
  });

  it("restores the previous body overflow when unmounted while open", () => {
    document.body.style.overflow = "scroll";
    const view = renderNavbar();

    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    expect(document.body.style.overflow).toBe("hidden");

    view.unmount();
    expect(document.body.style.overflow).toBe("scroll");
  });
});


describe("Navbar interaction safeguards", () => {
  it.each([
    ["/contact", "en"],
    ["/en/contact", "en"],
    ["/de/contact", "de"],
    ["/hu/contact", "hu"],
  ] as const)("highlights contact at %s", (pathname, locale) => {
    renderNavbar(pathname);

    expect(screen.getByRole("link", {
      name: getNavigation(locale).actions.contactShort,
    })).toHaveAttribute("aria-current", "page");
    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    expect(within(document.getElementById("mobile-navigation")!).getByRole("link", {
      name: getNavigation(locale).actions.contact,
    })).toHaveAttribute("aria-current", "page");
  });

  it("keeps navigation visible during keyboard interaction", () => {
    const originalPosition = Object.getOwnPropertyDescriptor(window, "scrollY");
    const root = document.scrollingElement ?? document.documentElement;

    vi.spyOn(root, "scrollHeight", "get")
      .mockReturnValue(window.innerHeight + 3000);

    function scrollTo(position: number) {
      Object.defineProperty(window, "scrollY", {
        configurable: true,
        value: position,
      });
      fireEvent.scroll(window);
    }

    try {
      scrollTo(0);
      renderNavbar();

      const header = screen.getByRole("banner");
      const home = screen.getByRole("link", { name: "Paszed home" });
      const contact = screen.getByRole("link", {
        name: getNavigation("en").actions.contactShort,
      });

      const originalMatches = home.matches.bind(home);
      let keyboard = true;

      vi.spyOn(home, "matches").mockImplementation((selector) =>
        selector === ":focus-visible" ? keyboard : originalMatches(selector),
      );

      scrollTo(500);
      expect(header).toHaveAttribute("data-navbar-hidden", "true");

      fireEvent.focus(home);
      scrollTo(700);
      expect(header).toHaveAttribute("data-navbar-hidden", "false");

      fireEvent.blur(home, { relatedTarget: contact });
      scrollTo(900);
      expect(header).toHaveAttribute("data-navbar-hidden", "false");

      fireEvent.blur(contact, { relatedTarget: document.body });
      scrollTo(1100);
      expect(header).toHaveAttribute("data-navbar-hidden", "true");

      fireEvent.focus(home);
      expect(header).toHaveAttribute("data-navbar-hidden", "false");

      fireEvent.pointerDown(home);
      scrollTo(1300);
      expect(header).toHaveAttribute("data-navbar-hidden", "true");

      keyboard = false;
      fireEvent.focus(home);
      expect(header).toHaveAttribute("data-navbar-hidden", "true");
    } finally {
      vi.restoreAllMocks();

      if (originalPosition) {
        Object.defineProperty(window, "scrollY", originalPosition);
      }
    }
  });
});
