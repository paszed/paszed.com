"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { localizePath } from "@/i18n";
import type { NavigationContent, NavigationItem } from "@/types/navigation";

interface NavbarMenuItemProps {
  item: NavigationItem;
  locale: "en" | "de" | "hu";
  content: NavigationContent;
}

export function NavbarMenuItem({
  item,
  locale,
  content,
}: NavbarMenuItemProps) {
  const pathname = usePathname();
  const href = localizePath(item.href, locale);
  const active = [href, `/${locale}${item.href}`].some(
    (path) => pathname === path || pathname.startsWith(`${path}/`),
  );

  return (
    <Link
      data-analytics-id={`navbar.desktop.${item.id}`}
      href={href}
      aria-current={active ? "page" : undefined}
      className={`group/nav relative flex h-full min-w-24 items-center justify-center whitespace-nowrap rounded-sm px-3 xl:min-w-28 text-[15px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-accent motion-reduce:transition-none ${
        active
          ? "text-fg"
          : "text-fg-secondary hover:text-accent focus-visible:text-accent"
      }`}
    >
      {content.items[item.id].label}

      <span
        aria-hidden="true"
        className={`absolute bottom-0 left-1/2 h-0.5 w-8 -translate-x-1/2 bg-accent transition-[transform,opacity] duration-200 motion-reduce:transition-none ${
          active
            ? "scale-x-100 opacity-100"
            : "scale-x-0 opacity-0"
        }`}
      />
    </Link>
  );
}
