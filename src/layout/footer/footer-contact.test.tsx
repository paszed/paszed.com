import { getLegalOverview } from "@/content/legal/overview";
import { getContact } from "@/content/contact";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Footer } from "@/layout/footer/footer";
import { ContactView } from "@/features/contact/components/contact-view";
import { footerNavigation, footerSocials } from "@/config/footer";
import { site } from "@/config/site";
import { getFooter } from "@/content/footer";
import { getLegalNavigation } from "@/content/legal/navigation";
import { localizePath } from "@/i18n";

const analytics = vi.hoisted(() => ({
  trackGithubClick: vi.fn(),
  trackContactCta: vi.fn(),
}));

vi.mock("@/analytics", () => analytics);

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

vi.mock("@/features/language-switcher", () => ({
  LanguageSwitcher: () => <span data-testid="language-switcher" />,
}));

vi.mock("@/ui/primitives/theme-toggle", () => ({
  ThemeToggle: () => <span data-testid="theme-toggle" />,
}));

describe("Footer", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it.each(["en", "de", "hu"] as const)(
    "renders localized footer content and navigation for %s",
    (locale) => {
      const content = getFooter(locale);
      render(<Footer locale={locale} />);

      const footer = screen.getByRole("contentinfo");
      expect(
        within(footer).getByRole("group", { name: content.preferencesLabel }),
      ).toBeInTheDocument();
      expect(
        within(footer).getByTestId("language-switcher"),
      ).toBeInTheDocument();
      expect(within(footer).getByTestId("theme-toggle")).toBeInTheDocument();
      expect(
        within(footer).getByRole("link", { name: "Paszed home" }),
      ).toHaveAttribute("href", localizePath("/", locale));

      const navigation = within(footer).getByRole("navigation", {
        name: content.navigation.title,
      });
      for (const link of footerNavigation) {
        const anchor = within(navigation).getByRole("link", {
          name: content.navigation.labels[link.id],
        });
        expect(anchor).toHaveAttribute("href", localizePath(link.href, locale));
        expect(anchor).toHaveAttribute(
          "data-analytics-id",
          `footer.navigation.${link.id}`,
        );
      }

      expect(
        within(footer).getByText(`© ${new Date().getFullYear()} ${site.owner}`),
      ).toBeInTheDocument();

      expect(
        within(footer).getByRole("link", {
          name: "Paszed home",
        }),
      ).toHaveTextContent(/^PASZED$/);

      const legal = getLegalNavigation(locale);
      const legalNavigation = within(footer).getByRole("navigation", {
        name: legal.shell.navigationLabel,
      });

      for (const page of legal.pages) {
        expect(
          within(legalNavigation).getByRole("link", {
            name: page.href.endsWith("/legal")
              ? getLegalOverview(locale).footerLabel
              : page.label,
          }),
        ).toHaveAttribute("href", page.href);
      }
    },
  );

  it.each(["en", "de", "hu"] as const)(
    "renders social links and external-link attributes for %s",
    (locale) => {
      const content = getFooter(locale);
      render(<Footer locale={locale} />);
      const socialNavigation = screen.getByRole("navigation", {
        name: content.social.ariaLabel,
      });

      for (const social of footerSocials) {
        const anchor = within(socialNavigation).getByRole("link", {
          name: social.label,
        });
        expect(anchor).toHaveAttribute("href", social.href);
        expect(anchor).toHaveAttribute(
          "data-analytics-id",
          `footer.social.${social.id}`,
        );
        expect(anchor.querySelector("svg")).toHaveAttribute(
          "aria-hidden",
          "true",
        );
        if (social.href.startsWith("http")) {
          expect(anchor).toHaveAttribute("target", "_blank");
          expect(anchor).toHaveAttribute("rel", "noopener noreferrer");
        } else {
          expect(anchor).not.toHaveAttribute("target");
          expect(anchor).not.toHaveAttribute("rel");
        }
      }
    },
  );

  it.each(["en", "de", "hu"] as const)(
    "renders direct contact links for %s",
    (locale) => {
      render(<Footer locale={locale} />);

      const email = screen.getByRole("link", { name: "Email" });
      expect(email).toHaveAttribute("href", `mailto:${site.email}`);
      expect(email).toHaveAttribute(
        "data-analytics-id",
        "footer.contact.email",
      );
      expect(email).not.toHaveAttribute("target");

      const discord = screen.getByRole("link", { name: "Discord" });
      expect(discord).toHaveAttribute("href", site.discordUrl);
      expect(discord).toHaveAttribute("target", "_blank");
      expect(discord).toHaveAttribute("rel", "noopener noreferrer");
      expect(discord).toHaveAttribute(
        "data-analytics-id",
        "footer.contact.discord",
      );

      const socials = screen.getByRole("navigation", {
        name: getFooter(locale).social.ariaLabel,
      });

      expect(
        within(socials).queryByRole("link", { name: "Email" }),
      ).not.toBeInTheDocument();
      expect(
        within(socials).queryByRole("link", { name: "Discord" }),
      ).not.toBeInTheDocument();
    },
  );

  it("tracks GitHub clicks without tracking other social links as GitHub clicks", () => {
    render(<Footer locale="en" />);
    const navigation = screen.getByRole("navigation", {
      name: getFooter("en").social.ariaLabel,
    });
    const github = footerSocials.find((social) => social.id === "github");
    expect(github).toBeDefined();
    fireEvent.click(within(navigation).getByRole("link", { name: "GitHub" }));
    expect(analytics.trackGithubClick).toHaveBeenCalledExactlyOnceWith(
      github!.href,
    );

    fireEvent.click(within(navigation).getByRole("link", { name: "LinkedIn" }));
    fireEvent.click(screen.getByRole("link", { name: "Email" }));
    expect(analytics.trackGithubClick).toHaveBeenCalledTimes(1);
  });
});

describe("ContactView", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders both email links and tracks each CTA independently", () => {
    const content = getContact("en");
    render(<ContactView content={content} />);

    expect(screen.getByText(content.emailLabel)).toBeInTheDocument();

    const address = screen.getByRole("link", { name: content.email });
    const send = screen.getByRole("link", { name: content.sendEmailLabel });
    for (const anchor of [address, send]) {
      expect(anchor).toHaveAttribute("href", `mailto:${content.email}`);
    }
    expect(address).toHaveAttribute(
      "data-analytics-id",
      "contact.email-address",
    );
    expect(send).toHaveAttribute("data-analytics-id", "contact.send-email");

    fireEvent.click(address);
    expect(analytics.trackContactCta).toHaveBeenNthCalledWith(
      1,
      "email-address",
    );
    fireEvent.click(send);
    expect(analytics.trackContactCta).toHaveBeenNthCalledWith(2, "send-email");
    expect(analytics.trackContactCta).toHaveBeenCalledTimes(2);
  });
});
