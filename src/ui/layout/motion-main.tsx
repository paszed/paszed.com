"use client";

import type { ReactNode } from "react";

const easing = "cubic-bezier(0.22, 1, 0.36, 1)";

export function observePageMotion(root: HTMLElement | null) {
  if (
    !root ||
    typeof IntersectionObserver === "undefined" ||
    typeof MutationObserver === "undefined" ||
    typeof Element.prototype.animate !== "function" ||
    typeof window.matchMedia !== "function"
  ) {
    return;
  }

  const scope = root;
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pending = new Set<Element>();
  const revealed = new WeakSet<Element>();
  const active = new Set<Animation>();

  function track(animation: Animation) {
    active.add(animation);

    const remove = () => {
      active.delete(animation);
    };

    void animation.finished.then(remove, remove);
  }

  function cancelAnimations() {
    for (const animation of active) {
      animation.cancel();
    }

    active.clear();
  }

  function reveal(element: Element) {
    if (preference.matches) return;

    const delay = Number.parseFloat(
      getComputedStyle(element).getPropertyValue("--reveal-delay"),
    );

    const options: KeyframeAnimationOptions = {
      duration: 600,
      delay: Number.isFinite(delay) ? delay : 0,
      easing,
      fill: "backwards",
    };

    const targets = element.getAttribute("data-motion-reveal") === "section"
      ? Array.from(element.children)
      : [element];

    for (const target of targets) {
      track(target.animate([
        { opacity: 0.65, transform: "translateY(12px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], options));
    }

    for (const connector of element.querySelectorAll(":scope > .motion-connector-horizontal")) {
      track(connector.animate([
        { transform: "scaleX(0)" },
        { transform: "scaleX(1)" },
      ], { ...options, duration: 700 }));
    }

    for (const connector of element.querySelectorAll(":scope > .motion-connector-vertical")) {
      track(connector.animate([
        { transform: "scaleY(0)" },
        { transform: "scaleY(1)" },
      ], { ...options, duration: 700 }));
    }
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting || !pending.has(entry.target)) continue;

      revealed.add(entry.target);
      pending.delete(entry.target);
      observer.unobserve(entry.target);

      reveal(entry.target);
    }
  }, {
    rootMargin: "0px 0px 32px 0px",
  });

  function sync() {
    const targets = new Set(
      Array.from(scope.querySelectorAll("[data-motion-reveal]"))
        .filter((element) => !revealed.has(element)),
    );

    for (const element of pending) {
      if (!targets.has(element)) {
        observer.unobserve(element);
        pending.delete(element);
      }
    }

    for (const element of targets) {
      if (!pending.has(element)) {
        pending.add(element);
        observer.observe(element);
      }
    }
  }

  const mutations = new MutationObserver(sync);
  mutations.observe(scope, { childList: true, subtree: true });
  preference.addEventListener("change", cancelAnimations);
  sync();

  return () => {
    observer.disconnect();
    mutations.disconnect();
    preference.removeEventListener("change", cancelAnimations);
    cancelAnimations();
  };
}

export function MotionMain({ children }: { children: ReactNode }) {
  return (
    <main
      ref={observePageMotion}
      id="main-content"
      tabIndex={-1}
      className="site-main"
    >
      {children}
    </main>
  );
}
