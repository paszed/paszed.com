import { describe, expect, it } from "vitest";
import { contactRoutes } from "@/config/contact";
import { resolveContactTopic } from "./resolve-contact-topic";

describe("resolveContactTopic", () => {
  it.each(contactRoutes)("accepts $value", ({ value }) => {
    expect(resolveContactTopic(value)).toBe(value);
  });

  it.each([undefined, "", "unknown", ["support", "sponsors"]])(
    "rejects invalid or ambiguous topics: %j",
    (value) => {
      expect(resolveContactTopic(value)).toBeNull();
    },
  );
});
