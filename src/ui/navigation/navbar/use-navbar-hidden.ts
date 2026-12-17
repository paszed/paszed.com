"use client";

import { useEffect, useState } from "react";
import { createNavbarScrollState, updateNavbarScroll } from "./navbar-scroll";

function readPosition(): number {
  const root = document.scrollingElement ?? document.documentElement;
  const maximum = Math.max(0, root.scrollHeight - window.innerHeight);

  return Math.min(Math.max(0, window.scrollY), maximum);
}

export function useNavbarHidden(pathname: string, locked: boolean): boolean {
  const [visibility, setVisibility] = useState({
    pathname,
    locked,
    hidden: false,
  });

  if (visibility.pathname !== pathname || visibility.locked !== locked) {
    setVisibility({ pathname, locked, hidden: false });
  }

  useEffect(() => {
    if (locked) return;

    let state = createNavbarScrollState(readPosition());

    function handleScroll() {
      const previous = state.hidden;
      state = updateNavbarScroll(state, readPosition());

      if (state.hidden !== previous) {
        setVisibility({ pathname, locked, hidden: state.hidden });
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [pathname, locked]);

  return !locked
    && visibility.pathname === pathname
    && visibility.locked === locked
    && visibility.hidden;
}
