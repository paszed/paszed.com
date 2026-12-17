import { describe, expect, it } from "vitest";
import { isValidEmail } from "./validate-email";

describe("isValidEmail", () => {
  it.each([
    "ada@example.com",
    "ada+projects@example.com",
    "ada@sub.example.com",
    "  ada@example.com  ",
    "ada@xn--bcher-kva.de",
  ])("accepts %s", (email) => {
    expect(isValidEmail(email)).toBe(true);
  });

  it.each([
    "",
    "invalid",
    "ada@@example.com",
    "@example.com",
    "ada@",
    "ada..test@example.com",
    ".ada@example.com",
    "ada.@example.com",
    "ada test@example.com",
    "ada@-example.com",
    "ada@example-.com",
    "ada@example..com",
    "ada@example",
    "ada@example.123",
    "ada@example.c",
    "ada@exam_ple.com",
    "a".repeat(65) + "@example.com",
    "ada@" + "a".repeat(64) + ".com",
    "ada@" + "a".repeat(250) + ".com",
  ])("rejects %s", (email) => {
    expect(isValidEmail(email)).toBe(false);
  });
});
