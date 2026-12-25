"use client";

import { useState } from "react";
import { useNavbarHidden } from "./use-navbar-hidden";
import { usePathname } from "next/navigation";

import { Container } from "@/ui/layout/container";
import { BrandWordmark } from "@/brand";
import { getNavigation } from "@/content/navigation";
import { getLocale, localizePath } from "@/i18n";
import { useMobileNavigation } from "@/providers/mobile-navigation-provider";
import { MobileNavbarMenu } from "./mobile-navbar-menu";
import { MobileNavbarTrigger } from "./mobile-navbar-trigger";
import { NavbarActions } from "./navbar-actions";
import { NavbarMenu } from "./navbar-menu";

export function Navbar() {
  const pathname = usePathname();
  const locale = getLocale(pathname.split("/")[1]);
  const content = getNavigation(locale);
  const {
    isMobileNavigationOpen,
    setIsMobileNavigationOpen,
  } = useMobileNavigation();

  const [keyboardFocused, setKeyboardFocused] = useState(false);
  const hidden = useNavbarHidden(
    pathname,
    isMobileNavigationOpen || keyboardFocused,
  );

  return (
    <header
      data-navbar-hidden={hidden}
      data-mobile-navigation-open={isMobileNavigationOpen}
      onFocusCapture={(event) => {
        setKeyboardFocused(event.target.matches(":focus-visible"));
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setKeyboardFocused(false);
        }
      }}
      onPointerDownCapture={() => setKeyboardFocused(false)}
      className="site-navbar fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 pt-[var(--site-safe-top)] backdrop-blur"
    >
      <Container>
        <div
          className="grid h-[var(--site-header-row-height)] grid-cols-[minmax(0,1fr)_auto] items-center gap-3 lg:gap-4 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]"
        >
          <div className="justify-self-start">
            <BrandWordmark href={localizePath("/", locale)} size="compact" />
          </div>

          <div className="hidden lg:block">
            <NavbarMenu
              locale={locale}
              content={content}
            />
          </div>

          <div className="hidden justify-self-end lg:block">
            <NavbarActions locale={locale} content={content} />
          </div>

          <div className="justify-self-end lg:hidden">
            <MobileNavbarTrigger
              isOpen={isMobileNavigationOpen}
              onOpenChange={setIsMobileNavigationOpen}
            />
          </div>
        </div>
      </Container>

      {isMobileNavigationOpen ? (
        <div className="absolute inset-x-0 top-full z-50 flex h-[calc(100dvh-var(--site-header-height))] flex-col overflow-y-auto overscroll-contain lg:hidden">
          <div className="shrink-0 border-b border-border bg-background pl-[max(var(--site-gutter),var(--site-safe-left))] pr-[max(var(--site-gutter),var(--site-safe-right))] pt-3 pb-[calc(0.75rem+var(--site-safe-bottom))]">
            <MobileNavbarMenu
              locale={locale}
              content={content}
              onClose={() => setIsMobileNavigationOpen(false)}
            />
          </div>
          <div
            data-testid="mobile-navigation-backdrop"
            aria-hidden="true"
            className="min-h-0 flex-1 bg-black/50 backdrop-blur-sm"
            onPointerDown={() => setIsMobileNavigationOpen(false)}
          />
        </div>
      ) : null}
    </header>
  );
}
