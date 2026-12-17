"use client";

import { useEffect } from "react";

export function RecoveryWorkerRegistration() {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") return;

    try {
      if (!("serviceWorker" in navigator)) return;

      void navigator.serviceWorker
        .register("/recovery-worker.js", { scope: "/" })
        .catch(() => undefined);
    } catch {
      // Recovery registration is optional.
    }
  }, []);

  return null;
}
