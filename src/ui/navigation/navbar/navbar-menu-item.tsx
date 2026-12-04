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
  const active = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      data-analytics-id={`navbar.desktop.${item.id}`}
      href={href}
      aria-current={active ? "page" : undefined}
      className={`group/nav relative flex h-full items-center text-[15px] font-semibold tracking-[-0.025em] transition-colors duration-150 ${
        active
          ? "text-fg"
          : "text-fg-secondary hover:text-accent focus-visible:text-accent"
      }`}
    >
      {content.items[item.id].label}

      <span
        aria-hidden="true"
        className={`absolute inset-x-0 bottom-0 h-[3px] bg-accent transition-[transform,opacity,box-shadow] duration-200 ${
          active
            ? "scale-x-100 opacity-100 shadow-[0_-2px_12px_color-mix(in_srgb,var(--accent)_45%,transparent)]"
            : "scale-x-0 opacity-0"
        }`}
      />
    </Link>
  );
}
