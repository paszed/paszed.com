// @vitest-environment jsdom

import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RecoveryWorkerRegistration } from "./recovery-worker-registration";

const original = Object.getOwnPropertyDescriptor(navigator, "serviceWorker");

function installWorker(value: unknown) {
  Object.defineProperty(navigator, "serviceWorker", {
    configurable: true,
    value,
  });
}

describe("RecoveryWorkerRegistration", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    if (original) {
      Object.defineProperty(navigator, "serviceWorker", original);
    } else {
      Reflect.deleteProperty(navigator, "serviceWorker");
    }
  });

  it("does not register outside production", () => {
    vi.stubEnv("NODE_ENV", "development");
    const register = vi.fn().mockResolvedValue(undefined);
    installWorker({ register });
    render(<RecoveryWorkerRegistration />);
    expect(register).not.toHaveBeenCalled();
  });

  it("registers the recovery worker in production", () => {
    vi.stubEnv("NODE_ENV", "production");
    const register = vi.fn().mockResolvedValue(undefined);
    installWorker({ register });
    render(<RecoveryWorkerRegistration />);
    expect(register).toHaveBeenCalledExactlyOnceWith(
      "/recovery-worker.js", { scope: "/" },
    );
  });

  it("handles unsupported service workers", () => {
    vi.stubEnv("NODE_ENV", "production");
    Reflect.deleteProperty(navigator, "serviceWorker");
    expect(() => render(<RecoveryWorkerRegistration />)).not.toThrow();
  });

  it("isolates rejected registrations", async () => {
    vi.stubEnv("NODE_ENV", "production");
    const register = vi.fn().mockRejectedValue(new Error("Denied"));
    installWorker({ register });
    render(<RecoveryWorkerRegistration />);
    await Promise.resolve();
    expect(register).toHaveBeenCalledTimes(1);
  });

  it("isolates synchronous registration failures", () => {
    vi.stubEnv("NODE_ENV", "production");
    const register = vi.fn(() => { throw new Error("Denied"); });
    installWorker({ register });
    expect(() => render(<RecoveryWorkerRegistration />)).not.toThrow();
    expect(register).toHaveBeenCalledTimes(1);
  });

  it("isolates inaccessible service worker properties", () => {
    vi.stubEnv("NODE_ENV", "production");
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      get() { throw new DOMException("Denied", "SecurityError"); },
    });
    expect(() => render(<RecoveryWorkerRegistration />)).not.toThrow();
  });
});
