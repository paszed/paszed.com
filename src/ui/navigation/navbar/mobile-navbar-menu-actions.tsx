"use client";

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
  return (
    <>
      <ButtonLink
        data-analytics-id="navbar.mobile.contact"
        href={localizePath("/contact", locale)}
        onClick={onClose}
        className="mt-4 w-full"
      >
        {content.actions.contact}
      </ButtonLink>
    </>
  );
}
