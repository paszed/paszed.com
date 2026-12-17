import { flushSync } from "react-dom";

export function transitionTheme(update: () => void): void {
  if (
    typeof document.startViewTransition !== "function" ||
    (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches ?? true)
  ) {
    update();
    return;
  }

  let applied = false;
  const apply = () => {
    if (applied) return;
    applied = true;
    flushSync(update);
  };

  try {
    const transition = document.startViewTransition(apply);
    void transition.ready.catch(() => {});
    void transition.updateCallbackDone.catch(apply);
    void transition.finished.catch(() => {});
  } catch {
    apply();
  }
}
