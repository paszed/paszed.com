import { describe, expect, it } from "vitest";
import { getPrivacyDocument } from "./privacy";

describe("Privacy disclosures", () => {
  it.each([
    ["en", "Browser storage", "Project Builder drafts,", "Project briefs transferred", "Resetting the builder"],
    ["de", "Browserspeicher", "Entwürfe im Projektkonfigurator,", "An das Kontaktformular übergebene", "Beim Zurücksetzen"],
    ["hu", "Böngészőtárhely", "A projekttervező piszkozatai,", "A kapcsolatfelvételi űrlapnak átadott", "A projekttervező visszaállítása"],
  ] as const)("discloses project storage exactly once in %s", (locale, heading, draft, handoff, reset) => {
    const section = getPrivacyDocument(locale).sections.find(
      (entry) => entry.heading === heading,
    );

    expect(section).toBeDefined();

    const text = section?.text.join(" ") ?? "";

    for (const phrase of [draft, handoff, reset]) {
      expect(text.split(phrase)).toHaveLength(2);
    }
  });
});
