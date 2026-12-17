import type { getCookiePreferences } from "@/content/cookie-preferences";

export type CookieContent = ReturnType<typeof getCookiePreferences>;
export type Section = "essential" | "analytics" | "storage";
export type Status = "idle" | "saved" | "error" | "cleared";
