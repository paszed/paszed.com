import { contactLimits } from "./contact-limits";
import { describe, expect, it } from "vitest";

import { correspondenceTemplates } from "@/content/contact/correspondence";
import { createContactCorrespondence, createContactMailto } from "@/features/contact/components/contact-mailto";

describe("createContactMailto", () => {
  it("routes technical correspondence to the personal inbox", () => {
    const mailto = createContactMailto({
      topic: "technical",
      name: "Ada",
      email: "ada@example.com",
      subject: "Fixture issue",
      message: "The fixture page is not loading.",
    });

    expect(mailto).not.toBeNull();
    expect(mailto).toContain("mailto:edvard@paszed.com?");
    expect(mailto).toContain("subject=Fixture%20issue");
    expect(new URL(mailto!).searchParams.get("body")).toBe(
      "Hello Edvard,\r\n\r\nThe fixture page is not loading.\r\n\r\nKind regards,\r\nAda\r\nada@example.com",
    );
    expect(mailto).toContain("The%20fixture%20page%20is%20not%20loading.");
  });

  it("returns null without a selected topic", () => {
    expect(
      createContactMailto({
        topic: null,
        name: "",
        email: "",
        subject: "",
        message: "",
      }),
    ).toBeNull();
  });
});

it("rejects an unrecognized contact topic", () => {
  expect(createContactMailto({
    topic: "unknown" as never,
    name: "Player",
    email: "player@example.com",
    subject: "Support",
    message: "Help",
  })).toBeNull();
});

describe("contact mailto edge cases", () => {
  const draft = {
    topic: "general" as const,
    name: "  Éva Müller  ",
    email: "eva+contact@example.com",
    subject: "  Hello & welcome?  ",
    message: "First line\nSecond line\r\nThird line",
  };

  it("preserves Unicode and reserved characters", () => {
    const mailto = createContactMailto(draft);
    expect(mailto).not.toBeNull();
    const url = new URL(mailto!);

    expect(url.pathname).toBe("edvard@paszed.com");
    expect(url.searchParams.get("subject")).toBe("Hello & welcome?");
    expect(url.searchParams.get("body")).toBe(
      "Hello Edvard,\r\n\r\nFirst line\r\nSecond line\r\nThird line\r\n\r\nKind regards,\r\nÉva Müller\r\neva+contact@example.com",
    );
  });

  it("encodes spaces and literal plus signs correctly", () => {
    const mailto = createContactMailto(draft);
    expect(mailto).toContain("%20");
    expect(mailto).toContain("%2B");
    expect(mailto).not.toContain("+");
  });

  it("rejects malformed email addresses", () => {
    expect(createContactMailto({ ...draft, email: "invalid" })).toBeNull();
  });

  it("rejects header injection attempts", () => {
    expect(createContactMailto({
      ...draft, subject: "Hello\r\nBcc: other@example.com",
    })).toBeNull();
  });

  it("rejects oversized messages", () => {
    expect(createContactMailto({
      ...draft, message: "a".repeat(contactLimits.message + 1),
    })).toBeNull();
  });
});

describe("structured correspondence", () => {
  const draft = {
    topic: "support" as const,
    name: "Ada",
    email: "ada@example.com",
    subject: "Project inquiry",
    message: "",
    projectBrief: "01. Project type\nWebsite",
  };

  it.each(["en", "de", "hu"] as const)(
    "formats and delivers the same project correspondence in %s",
    (locale) => {
      const template = correspondenceTemplates[locale];
      const result = createContactCorrespondence(draft, template)!;

      expect(result).not.toBeNull();
      expect(result.body).toBe([
        template.greeting,
        template.projectIntroduction,
        "01. Project type\r\nWebsite",
        `${template.closing}\r\nAda\r\nada@example.com`,
      ].join("\r\n\r\n"));

      const url = new URL(result.mailto);
      expect(url.pathname).toBe(result.recipient);
      expect(url.searchParams.get("subject")).toBe(result.subject);
      expect(url.searchParams.get("body")).toBe(result.body);
      expect(createContactMailto(draft, template)).toBe(result.mailto);
    },
  );

  it("includes an additional personal message before the brief", () => {
    const result = createContactCorrespondence({
      ...draft, message: "I would appreciate your advice.",
    })!;

    expect(result.body).toContain(
      "I would appreciate your advice.\r\n\r\n01. Project type",
    );
  });

  it.each(["", "   ", "\u0000", "a".repeat(6001)])(
    "rejects an invalid attached brief",
    (projectBrief) => {
      expect(createContactCorrespondence({
        ...draft, projectBrief,
      })).toBeNull();
    },
  );

  it("requires a message without an attached brief", () => {
    expect(createContactCorrespondence({
      ...draft, projectBrief: undefined,
    })).toBeNull();
  });
});
