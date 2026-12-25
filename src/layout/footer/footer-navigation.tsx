import { ArrowUpRight } from "lucide-react";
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
      <h2 className="font-mono text-[13px] font-medium uppercase tracking-[0.16em] text-fg">
        {content.navigation.title}
      </h2>

      <ul className="mt-2 space-y-0 sm:mt-5 sm:space-y-3">
        {footerNavigation.map((link) => (
          <li key={link.id}>
            <FooterNavigationLink
              href={localizePath(link.href, locale)}
              data-analytics-id={`footer.navigation.${link.id}`}
              className="group inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-sm text-base [overflow-wrap:anywhere] sm:min-h-0 sm:text-[17px] leading-7 text-fg-secondary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {content.navigation.labels[link.id]}
              <ArrowUpRight className="size-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none" aria-hidden="true" />
            </FooterNavigationLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
