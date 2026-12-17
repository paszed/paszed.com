"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localizePath, type Locale } from "@/i18n";
import type { NavigationContent } from "@/types/navigation";

interface NavbarActionsProps {
  locale: Locale;
  content: NavigationContent;
}

export function NavbarActions({ locale, content }: NavbarActionsProps) {
  const pathname = usePathname();
  const href = localizePath("/contact", locale);
  const active = pathname === href || pathname === `/${locale}/contact`;

  return (
    <div className="flex items-center">
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        className={`inline-flex min-h-11 items-center justify-center whitespace-nowrap rounded-sm border px-5 text-[15px] font-medium transition-colors hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none ${
          active ? "border-accent text-accent" : "border-border text-fg"
        }`}
      >
        {content.actions.contactShort}
      </Link>
    </div>
  );
}
