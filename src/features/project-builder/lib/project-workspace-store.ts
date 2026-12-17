import {
  PROJECT_WORKSPACE_KEY,
  type ProjectWorkspaceState,
} from "./project-workspace-storage";

const listeners = new Set<() => void>();
let fallback: string | null = null;
let storageFailed = false;

export function getWorkspaceSnapshot(): string | null {
  if (storageFailed) return fallback;
  try {
    return window.localStorage.getItem(PROJECT_WORKSPACE_KEY);
  } catch {
    return fallback;
  }
}

export function getWorkspaceServerSnapshot(): null {
  return null;
}

export function subscribeWorkspace(listener: () => void): () => void {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function writeWorkspace(state: ProjectWorkspaceState | null): void {
  fallback = state ? JSON.stringify(state) : null;

  try {
    if (fallback === null) {
      window.localStorage.removeItem(PROJECT_WORKSPACE_KEY);
    } else {
      window.localStorage.setItem(PROJECT_WORKSPACE_KEY, fallback);
    }
    storageFailed = false;
  } catch {
    storageFailed = true;
  }

  listeners.forEach((listener) => listener());
}
