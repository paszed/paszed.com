"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

type Props = ComponentProps<typeof Link>;

export function FooterNavigationLink({ href, onClick, ...props }: Props) {
  const pathname = usePathname();

  return (
    <Link
      href={href}
      scroll
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || typeof href !== "string") return;

        const destination = new URL(href, window.location.href);
        if (
          destination.origin === window.location.origin &&
          destination.pathname === pathname &&
          !destination.hash
        ) {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        }
      }}
      {...props}
    />
  );
}
