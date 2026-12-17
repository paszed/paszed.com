import { contactLimits } from "./contact-limits";
import { describe, expect, it } from "vitest";

import { createContactMailto } from "@/features/contact/components/contact-mailto";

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
    expect(mailto).toContain("Name%3A%20Ada");
    expect(mailto).toContain("Email%3A%20ada%40example.com");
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
      "Name: Éva Müller\r\nEmail: eva+contact@example.com\r\n\r\nFirst line\r\nSecond line\r\nThird line",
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
