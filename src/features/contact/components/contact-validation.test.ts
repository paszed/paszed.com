import { describe, expect, it } from "vitest";
import { isContactDraftValid } from "./contact-validation";
import { contactLimits } from "./contact-limits";
import type { ContactDraft } from "./contact-types";

const valid: ContactDraft = {
  topic: "general",
  name: "Ada Lovelace",
  email: "ada@example.com",
  subject: "Introduction",
  message: "Hello Edvard.",
};

describe("contact validation", () => {
  it("accepts valid correspondence", () => {
    expect(isContactDraftValid(valid)).toBe(true);
  });

  it.each(["name", "email", "subject", "message"] as const)(
    "rejects whitespace-only %s", (field) => {
      expect(isContactDraftValid({ ...valid, [field]: "   " })).toBe(false);
    },
  );

  it.each(["name", "email", "subject", "message"] as const)(
    "rejects oversized %s", (field) => {
      expect(isContactDraftValid({
        ...valid, [field]: "a".repeat(contactLimits[field] + 1),
      })).toBe(false);
    },
  );

  it.each(["invalid", "ada@", "@example.com", "a b@example.com"])(
    "rejects malformed email %s", (email) => {
      expect(isContactDraftValid({ ...valid, email })).toBe(false);
    },
  );

  it("rejects header line breaks", () => {
    expect(isContactDraftValid({
      ...valid, subject: "Hello\r\nBcc: other@example.com",
    })).toBe(false);
  });

  it("accepts multiline messages", () => {
    expect(isContactDraftValid({
      ...valid, message: "Hello.\n\nKind regards.",
    })).toBe(true);
  });

  it("rejects an absent topic", () => {
    expect(isContactDraftValid({ ...valid, topic: null })).toBe(false);
  });
});

describe("contact input constraints", () => {
  it("rejects excessive consecutive blank lines", () => {
    expect(isContactDraftValid({
      ...valid, message: "First paragraph\n\n\nSecond paragraph",
    })).toBe(false);
  });

  it("accepts a normal paragraph break", () => {
    expect(isContactDraftValid({
      ...valid, message: "First paragraph\n\nSecond paragraph",
    })).toBe(true);
  });

  it("accepts a message at its exact character limit", () => {
    expect(isContactDraftValid({
      ...valid, message: "a".repeat(contactLimits.message),
    })).toBe(true);
  });
});

describe("contact message control characters", () => {
  it.each([0, 8, 11, 12, 14, 31, 127])(
    "rejects control character %i", (code) => {
      expect(isContactDraftValid({
        ...valid,
        message: `Hello${String.fromCharCode(code)}world`,
      })).toBe(false);
    },
  );

  it("accepts CRLF paragraph breaks", () => {
    expect(isContactDraftValid({
      ...valid,
      message: "Hello.\r\n\r\nKind regards.",
    })).toBe(true);
  });
});
