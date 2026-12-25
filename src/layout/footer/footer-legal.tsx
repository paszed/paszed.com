import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/i18n";
import { getLegalOverview } from "@/content/legal/overview";
import { getLegalNavigation } from "@/content/legal/navigation";

export function FooterLegal({ locale }: { locale: Locale }) {
  const navigation = getLegalNavigation(locale);

  return (
    <nav aria-label={navigation.shell.navigationLabel}>
      <h2 className="mb-2 font-mono sm:mb-5 text-[13px] font-medium uppercase tracking-[0.16em] text-fg">
        {navigation.shell.navigationLabel}
      </h2>
      <ul className="space-y-0 sm:space-y-3">
        {navigation.pages.map((page) => (
          <li key={page.href}>
            <Link
              href={page.href}
              className="group inline-flex min-h-11 max-w-full items-center gap-1.5 rounded-sm text-base [overflow-wrap:anywhere] sm:min-h-0 sm:text-[17px] leading-7 text-fg-secondary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {page.href === navigation.pages[0].href
                ? getLegalOverview(locale).footerLabel
                : page.label}
              <ArrowUpRight
                className="size-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
