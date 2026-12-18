"use client";

import { usePathname } from "next/navigation";
import { getFooter } from "@/content/footer";
import { LanguageSwitcher } from "@/features/language-switcher";
import { ThemeToggle } from "@/ui/primitives/theme-toggle";
import { ButtonLink } from "@/ui/primitives/button";

import { localizePath, type Locale } from "@/i18n";
import type { NavigationContent } from "@/types/navigation";

interface MobileNavbarMenuActionsProps {
  content: NavigationContent;
  locale: Locale;
  onClose: () => void;
}

export function MobileNavbarMenuActions({
  content,
  locale,
  onClose,
}: MobileNavbarMenuActionsProps) {
  const pathname = usePathname();
  const href = localizePath("/contact", locale);
  const active = pathname === href || pathname === `/${locale}/contact`;
  const preferencesLabel = getFooter(locale).preferencesLabel;

  return (
    <div className="flex flex-col gap-4 pt-4">
      <ButtonLink
        data-analytics-id="navbar.mobile.contact"
        href={href}
        aria-current={active ? "page" : undefined}
        onClick={onClose}
        className="min-h-12 w-full"
      >
        {content.actions.contact}
      </ButtonLink>

      <div
        role="group"
        aria-label={preferencesLabel}
        className="flex items-center justify-center gap-3 border-t border-border-muted pt-4"
      >
        <div className="flex items-center gap-5">
          <LanguageSwitcher showLabel onNavigate={onClose} />
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
