import type { CSSProperties } from "react";
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MotionMain, observePageMotion } from "./motion-main";

const observe = vi.fn();
const unobserve = vi.fn();
const disconnect = vi.fn();
const observeMutations = vi.fn();
const disconnectMutations = vi.fn();
const removePreferenceListener = vi.fn();

let notifyIntersection: IntersectionObserverCallback;
let notifyMutation: MutationCallback;
let notifyPreference: () => void;
let reducedMotion = false;

const addPreferenceListener = vi.fn(
  (_type: string, callback: () => void) => {
    notifyPreference = callback;
  },
);

interface MockAnimation {
  finished: Promise<void>;
  finish: () => void;
  cancel: ReturnType<typeof vi.fn>;
}

const animations: MockAnimation[] = [];

const animate = vi.fn(() => {
  let finish!: () => void;
  let cancel!: () => void;

  const finished = new Promise<void>((resolve, reject) => {
    finish = () => resolve();
    cancel = () => reject(new Error("Animation cancelled"));
  });

  const animation = { finished, finish, cancel: vi.fn(cancel) };
  animations.push(animation);

  return animation;
});

const originalAnimate = Object.getOwnPropertyDescriptor(Element.prototype, "animate");

beforeEach(() => {
  vi.clearAllMocks();
  animations.length = 0;
  reducedMotion = false;

  Object.defineProperty(Element.prototype, "animate", {
    configurable: true,
    writable: true,
    value: animate,
  });

  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: IntersectionObserverCallback) {
      notifyIntersection = callback;
    }

    observe = observe;
    unobserve = unobserve;
    disconnect = disconnect;
  });

  vi.stubGlobal("MutationObserver", class {
    constructor(callback: MutationCallback) {
      notifyMutation = callback;
    }

    observe = observeMutations;
    disconnect = disconnectMutations;
  });

  vi.stubGlobal("matchMedia", vi.fn(() => ({
    get matches() { return reducedMotion; },
    addEventListener: addPreferenceListener,
    removeEventListener: removePreferenceListener,
  })));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();

  if (originalAnimate) {
    Object.defineProperty(Element.prototype, "animate", originalAnimate);
  } else {
    Reflect.deleteProperty(Element.prototype, "animate");
  }
});

function intersect(target: Element, isIntersecting: boolean) {
  notifyIntersection(
    [{ target, isIntersecting } as IntersectionObserverEntry],
    {} as IntersectionObserver,
  );
}

describe("page motion", () => {
  it("animates intersecting content once without modifying its attributes", async () => {
    const { unmount } = render(
      <MotionMain>
        <div data-motion-reveal="item">Reveal me</div>
        <div>Unmarked content</div>
      </MotionMain>,
    );

    const main = screen.getByRole("main");
    const target = screen.getByText("Reveal me");

    expect(main).toHaveAttribute("id", "main-content");
    expect(main).toHaveAttribute("tabindex", "-1");
    expect(main).toHaveClass("site-main");
    expect(observe).toHaveBeenCalledExactlyOnceWith(target);

    expect(observeMutations).toHaveBeenCalledExactlyOnceWith(
      main,
      { childList: true, subtree: true },
    );

    const originalMarkup = target.outerHTML;

    intersect(target, false);
    expect(animate).not.toHaveBeenCalled();

    intersect(target, true);
    expect(animate).toHaveBeenCalledOnce();
    expect(target.outerHTML).toBe(originalMarkup);
    expect(unobserve).toHaveBeenCalledExactlyOnceWith(target);

    intersect(target, true);
    expect(animate).toHaveBeenCalledOnce();

    const animation = animations[0]!;
    animation.finish();
    await Promise.resolve();

    unmount();

    expect(animation.cancel).not.toHaveBeenCalled();
    expect(disconnect).toHaveBeenCalledOnce();
    expect(disconnectMutations).toHaveBeenCalledOnce();
    expect(removePreferenceListener).toHaveBeenCalledWith(
      "change", notifyPreference,
    );
  });

  it("animates section content and both connector orientations", () => {
    render(
      <MotionMain>
        <section data-motion-reveal="section" aria-label="Section">
          <h2>Heading</h2>
          <p>Body</p>
        </section>

        <div
          data-motion-reveal="item"
          style={{ "--reveal-delay": "120ms" } as CSSProperties}
        >
          Stage
          <span className="motion-connector-horizontal" />
          <span className="motion-connector-vertical" />
        </div>
      </MotionMain>,
    );

    intersect(screen.getByRole("region", { name: "Section" }), true);
    expect(animate).toHaveBeenCalledTimes(2);

    intersect(screen.getByText("Stage"), true);
    expect(animate).toHaveBeenCalledTimes(5);

    expect(animate).toHaveBeenCalledWith(
      [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
      expect.objectContaining({ duration: 700, delay: 120 }),
    );

    expect(animate).toHaveBeenCalledWith(
      [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }],
      expect.objectContaining({ duration: 700, delay: 120 }),
    );
  });

  it("respects reduced motion and cancels animations when preferences change", async () => {
    const { unmount } = render(
      <MotionMain>
        <div data-motion-reveal="item">First</div>
        <div data-motion-reveal="item">Second</div>
      </MotionMain>,
    );

    reducedMotion = true;
    intersect(screen.getByText("First"), true);
    expect(animate).not.toHaveBeenCalled();

    reducedMotion = false;
    intersect(screen.getByText("Second"), true);
    expect(animate).toHaveBeenCalledOnce();

    reducedMotion = true;
    notifyPreference();

    const animation = animations[0]!;
    expect(animation.cancel).toHaveBeenCalledOnce();

    await Promise.resolve();
    unmount();

    expect(animation.cancel).toHaveBeenCalledOnce();
  });

  it("tracks inserted elements without repeating completed reveals", () => {
    const { rerender } = render(
      <MotionMain>
        <div key="revealed" data-motion-reveal="item">Revealed</div>
        <div key="retained" data-motion-reveal="item">Retained</div>
        <div key="removed" data-motion-reveal="item">Removed</div>
      </MotionMain>,
    );

    const revealed = screen.getByText("Revealed");
    const retained = screen.getByText("Retained");
    const removed = screen.getByText("Removed");

    intersect(revealed, true);

    rerender(
      <MotionMain>
        <div key="revealed" data-motion-reveal="item">Revealed</div>
        <div key="retained" data-motion-reveal="item">Retained</div>
        <div key="inserted" data-motion-reveal="item">Inserted</div>
      </MotionMain>,
    );

    notifyMutation([], {} as MutationObserver);

    const inserted = screen.getByText("Inserted");

    expect(observe).toHaveBeenCalledWith(inserted);
    expect(unobserve).toHaveBeenCalledWith(removed);
    expect(observe.mock.calls.filter(([target]) => target === revealed)).toHaveLength(1);
    expect(observe.mock.calls.filter(([target]) => target === retained)).toHaveLength(1);

    intersect(inserted, true);
    expect(animate).toHaveBeenCalledTimes(2);
  });

  it.each([
    "IntersectionObserver",
    "MutationObserver",
    "matchMedia",
  ])("remains functional without %s", (name) => {
    vi.stubGlobal(name, undefined);

    render(
      <MotionMain>
        <div data-motion-reveal="item">Visible content</div>
      </MotionMain>,
    );

    expect(screen.getByText("Visible content")).toBeVisible();
    expect(observe).not.toHaveBeenCalled();
    expect(animate).not.toHaveBeenCalled();
  });

  it("does not initialize without the Web Animations API", () => {
    Object.defineProperty(Element.prototype, "animate", {
      configurable: true,
      value: undefined,
    });

    expect(observePageMotion(document.createElement("main"))).toBeUndefined();
    expect(observe).not.toHaveBeenCalled();
  });

  it("does not initialize without a root element", () => {
    expect(observePageMotion(null)).toBeUndefined();
    expect(observe).not.toHaveBeenCalled();
  });
});
