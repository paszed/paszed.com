"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { localizePath, type Locale } from "@/i18n";
import type { NavigationContent, NavigationItem } from "@/types/navigation";

interface MobileNavbarMenuItemProps {
  item: NavigationItem;
  content: NavigationContent;
  locale: Locale;
  onClose: () => void;
}

export function MobileNavbarMenuItem({
  item,
  content,
  locale,
  onClose,
}: MobileNavbarMenuItemProps) {
  const itemContent = content.items[item.id];
  const pathname = usePathname();
  const href = localizePath(item.href, locale);
  const active = [href, `/${locale}${item.href}`].some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

  return (
    <Link
      data-analytics-id={`navbar.mobile.${item.id}`}
      href={href}
      aria-current={active ? "page" : undefined}
      onClick={onClose}
      className={`flex min-h-14 items-center px-3 py-3 text-lg font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-accent motion-reduce:transition-none ${
        active
          ? "bg-surface text-accent"
          : "text-fg hover:bg-surface hover:text-accent"
      }`}
    >
      {itemContent.label}
    </Link>
  );
}
