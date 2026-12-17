"use client";

import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(callback: () => void) {
  const media = window.matchMedia?.(query);
  if (!media) return () => {};

  if (typeof media.addEventListener === "function") {
    media.addEventListener("change", callback);
    return () => media.removeEventListener("change", callback);
  }

  if (typeof media.addListener === "function") {
    media.addListener(callback);
    return () => media.removeListener(callback);
  }

  return () => {};
}

function getSnapshot() {
  return window.matchMedia?.(query)?.matches ?? true;
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, () => true);
}
