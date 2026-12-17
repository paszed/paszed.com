const SESSION_KEY = "paszed:analytics:session";

export function getSessionId(): string | null {
  if (typeof window === "undefined") {
    throw new Error("getSessionId() must be called in the browser");
  }

  try {
    const storage = window.sessionStorage;
    const existing = storage.getItem(SESSION_KEY);

    if (existing) {
      return existing;
    }

    const sessionId = crypto.randomUUID();

    storage.setItem(SESSION_KEY, sessionId);

    return sessionId;
  } catch {
    return null;
  }
}
