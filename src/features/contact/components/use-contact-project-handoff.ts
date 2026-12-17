"use client";

import { useSyncExternalStore } from "react";
import { PROJECT_HANDOFF_KEY, isProjectHandoff, type ProjectHandoff } from "@/features/project-builder/lib/project-handoff";

function subscribe() {
  return () => {};
}

function getServerSnapshot(): string | null {
  return null;
}

function getSnapshot(): string | null {
  try {
    return sessionStorage.getItem(PROJECT_HANDOFF_KEY);
  } catch {
    return null;
  }
}

export function useContactProjectHandoff(enabled: boolean): ProjectHandoff | null {
  const stored = useSyncExternalStore(
    subscribe,
    enabled ? getSnapshot : getServerSnapshot,
    getServerSnapshot,
  );

  if (!stored) return null;

  try {
    const value: unknown = JSON.parse(stored);
    return isProjectHandoff(value) ? value : null;
  } catch {
    return null;
  }
}
