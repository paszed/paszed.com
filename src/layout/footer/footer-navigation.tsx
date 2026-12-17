import { footerNavigation } from "@/config/footer";
import type { FooterContent } from "@/content/footer/types";
import { localizePath, type Locale } from "@/i18n";
import { FooterNavigationLink } from "./footer-navigation-link";

interface FooterNavigationProps {
  content: FooterContent;
  locale: Locale;
}

export function FooterNavigation({ content, locale }: FooterNavigationProps) {
  return (
    <nav aria-label={content.navigation.title}>
      <h2 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-fg">
        {content.navigation.title}
      </h2>

      <ul className="mt-5 space-y-3">
        {footerNavigation.map((link) => (
          <li key={link.id}>
            <FooterNavigationLink
              href={localizePath(link.href, locale)}
              data-analytics-id={`footer.navigation.${link.id}`}
              className="group inline-flex items-center gap-1.5 rounded-sm text-base leading-7 text-fg-secondary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {content.navigation.labels[link.id]}
            </FooterNavigationLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
