"use client";

import type { ReactNode } from "react";
import { createContext, useContext, useEffect, useState } from "react";

interface MobileNavigationContextValue {
  isMobileNavigationOpen: boolean;
  setIsMobileNavigationOpen: (isOpen: boolean) => void;
}

const MobileNavigationContext = createContext<MobileNavigationContextValue | undefined>(undefined);

interface MobileNavigationProviderProps {
  children: ReactNode;
  desktopQuery?: string;
  backgroundSelector?: string;
  managedHeaderSelector?: string;
}

export function MobileNavigationProvider({
  children,
  desktopQuery = "(min-width: 64rem)",
  backgroundSelector = ".site-main, [data-site-footer], .site-skip-link",
  managedHeaderSelector,
}: MobileNavigationProviderProps) {
  const [isMobileNavigationOpen, setIsMobileNavigationOpen] = useState(false);

  useEffect(() => {
    if (!isMobileNavigationOpen) return;

    const trigger = document.querySelector<HTMLButtonElement>(
      `[data-mobile-navigation-trigger]`
    );
    const header = trigger?.closest("header");
    const background = Array.from(
      document.querySelectorAll<HTMLElement>(backgroundSelector)
    ).map((element) => ({ element, inert: element.inert }));

    background.forEach(({ element }) => { element.inert = true; });

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function restoreDocument() {
      document.body.style.overflow = originalOverflow;
      background.forEach(({ element, inert }) => { element.inert = inert; });
    }

    if (managedHeaderSelector && !header?.matches(managedHeaderSelector)) {
      return restoreDocument;
    }

    const desktop = window.matchMedia?.(desktopQuery);

    function closeOnDesktop() {
      if (desktop?.matches) setIsMobileNavigationOpen(false);
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.defaultPrevented) return;
      if (event.key === "Escape") {
        event.preventDefault();

        const expandedControl = header?.querySelector<HTMLButtonElement>(
          `#mobile-navigation button[aria-expanded="true"][aria-controls]`,
        );

        if (expandedControl) {
          expandedControl.click();
          expandedControl.focus();
          return;
        }

        setIsMobileNavigationOpen(false);
        trigger?.focus();
        return;
      }

      if (event.key !== "Tab" || !header) return;

      const focusable = Array.from(
        header.querySelectorAll<HTMLElement>("a[href], button:not(:disabled)")
      ).filter((element) => element.tabIndex >= 0 && element.getClientRects().length > 0);

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    function closeOnNavigation() { setIsMobileNavigationOpen(false); }

    desktop?.addEventListener("change", closeOnDesktop);
    window.addEventListener("popstate", closeOnNavigation);
    window.addEventListener("keydown", closeOnEscape);
    closeOnDesktop();

    return () => {
      desktop?.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("popstate", closeOnNavigation);
      window.removeEventListener("keydown", closeOnEscape);
      restoreDocument();
    };
  }, [isMobileNavigationOpen, desktopQuery, backgroundSelector, managedHeaderSelector]);

  return (
    <MobileNavigationContext.Provider value={{ isMobileNavigationOpen, setIsMobileNavigationOpen }}>
      {children}
    </MobileNavigationContext.Provider>
  );
}

export function useMobileNavigation() {
  const context = useContext(MobileNavigationContext);

  if (!context) {
    throw new Error("useMobileNavigation must be used within a MobileNavigationProvider.");
  }

  return context;
}
