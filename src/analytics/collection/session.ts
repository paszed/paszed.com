import { readAnalyticsStorage, writeAnalyticsStorage } from "../core/storage";
import { track } from "../core/client";
import { getSessionId } from "../session";

const STARTED_KEY = "paszed:analytics:started";

export function startSession(path: string): void {
  if (typeof window === "undefined") return;

  try {
    if (!getSessionId()) return;
  } catch {
    return;
  }
  const started = readAnalyticsStorage(STARTED_KEY);

  if (started) {
    void track({
      type: "session_resume",
      path,
    });
    return;
  }

  if (!writeAnalyticsStorage(STARTED_KEY, "1")) return;

  void track({
    type: "session_start",
    path,
  });

}
