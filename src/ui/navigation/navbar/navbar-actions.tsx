import Link from "next/link";

import { localizePath, type Locale } from "@/i18n";
import type { NavigationContent } from "@/types/navigation";

interface NavbarActionsProps {
  locale: Locale;
  content: NavigationContent;
}

export function NavbarActions({ locale, content }: NavbarActionsProps) {
  return (
    <div className="flex items-center gap-3">
      <Link
        href={localizePath("/contact", locale)}
        className="inline-flex min-h-11 items-center justify-center rounded-sm border border-border px-6 text-base font-medium text-fg transition-colors hover:border-accent hover:text-accent"
      >
        {content.actions.contactShort}
      </Link>
    </div>
  );
}
