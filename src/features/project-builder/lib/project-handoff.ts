export const PROJECT_HANDOFF_KEY = "paszed:project:handoff";
export const PROJECT_BRIEF_MAX_LENGTH = 6000;

export interface ProjectHandoff {
  version: 1;
  subject: string;
  brief: string;
}

export function isProjectHandoff(value: unknown): value is ProjectHandoff {
  if (typeof value !== "object" || value === null) return false;

  const candidate = value as Record<string, unknown>;

  return candidate.version === 1
    && typeof candidate.subject === "string"
    && candidate.subject.trim().length > 0
    && candidate.subject.length <= 100
    && !/[\x00-\x1f\x7f]/.test(candidate.subject)
    && typeof candidate.brief === "string"
    && candidate.brief.trim().length > 0
    && candidate.brief.length <= PROJECT_BRIEF_MAX_LENGTH
    && !/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(candidate.brief);
}

export function storeProjectHandoff(handoff: ProjectHandoff): boolean {
  if (!isProjectHandoff(handoff)) return false;

  try {
    sessionStorage.setItem(PROJECT_HANDOFF_KEY, JSON.stringify(handoff));
    return true;
  } catch {
    return false;
  }
}

export function readProjectHandoff(): ProjectHandoff | null {
  try {
    const stored = sessionStorage.getItem(PROJECT_HANDOFF_KEY);
    if (!stored) return null;

    const value: unknown = JSON.parse(stored);
    return isProjectHandoff(value) ? value : null;
  } catch {
    return null;
  }
}

export function clearProjectHandoff(): void {
  try {
    sessionStorage.removeItem(PROJECT_HANDOFF_KEY);
  } catch {
    // Storage may be unavailable.
  }
}
