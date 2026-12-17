import { describe, expect, it } from "vitest";
import {
  createContactCorrespondence,
  createContactMailto,
  MAX_CONTACT_MAILTO_LENGTH,
} from "./contact-mailto";
import type { ContactDraft } from "./contact-types";

const draft: ContactDraft = {
  topic: "general",
  name: "Test User",
  email: "test@example.com",
  subject: "Project inquiry",
  message: "I would like to discuss a project.",
};

describe("Contact email delivery", () => {
  it("prefills short messages completely", () => {
    const correspondence = createContactCorrespondence(draft)!;
    const url = new URL(correspondence.mailto);

    expect(correspondence.requiresManualBody).toBe(false);
    expect(url.searchParams.get("body")).toBe(correspondence.body);
    expect(url.searchParams.get("subject")).toBe(draft.subject);
    expect(createContactMailto(draft)).toBe(correspondence.mailto);
  });

  it("preserves long project briefs without oversized mailto URLs", () => {
    const projectBrief = "Project brief\n\n" + "é".repeat(900);

    const correspondence = createContactCorrespondence({
      ...draft,
      projectBrief,
    })!;

    const url = new URL(correspondence.mailto);

    expect(correspondence.requiresManualBody).toBe(true);
    expect(correspondence.mailto.length).toBeLessThanOrEqual(MAX_CONTACT_MAILTO_LENGTH);
    expect(url.searchParams.get("subject")).toBe(draft.subject);
    expect(url.searchParams.has("body")).toBe(false);
    expect(correspondence.body).toContain(projectBrief.replace(/\n/g, "\r\n"));
    expect(correspondence.body).toContain(draft.email);

    expect(createContactMailto({ ...draft, projectBrief })).toBeNull();
  });

  it("does not bypass validation when preparing a manual draft", () => {
    expect(createContactCorrespondence({
      ...draft,
      email: "invalid",
      projectBrief: "é".repeat(900),
    })).toBeNull();
  });
});
