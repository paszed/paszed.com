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
}

export function MobileNavigationProvider({ children }: MobileNavigationProviderProps) {
  const [isMobileNavigationOpen, setIsMobileNavigationOpen] = useState(false);

  useEffect(() => {
    if (!isMobileNavigationOpen) return;

    const trigger = document.querySelector<HTMLButtonElement>(
      `[data-analytics-id="navbar.mobile.menu-toggle"]`
    );
    const header = trigger?.closest("header");
    const background = Array.from(
      document.querySelectorAll<HTMLElement>(".site-main, .site-shell > footer, .site-skip-link")
    ).map((element) => ({ element, inert: element.inert }));

    background.forEach(({ element }) => { element.inert = true; });

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const desktop = window.matchMedia?.("(min-width: 64rem)");

    function closeOnDesktop() {
      if (desktop?.matches) setIsMobileNavigationOpen(false);
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsMobileNavigationOpen(false);
        trigger?.focus();
        return;
      }

      if (event.key !== "Tab" || !header) return;

      const focusable = Array.from(
        header.querySelectorAll<HTMLElement>("a[href], button:not(:disabled)")
      ).filter((element) => element.getClientRects().length > 0);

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

    desktop?.addEventListener("change", closeOnDesktop);
    window.addEventListener("keydown", closeOnEscape);
    closeOnDesktop();

    return () => {
      desktop?.removeEventListener("change", closeOnDesktop);
      window.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = originalOverflow;
      background.forEach(({ element, inert }) => { element.inert = inert; });
    };
  }, [isMobileNavigationOpen]);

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
