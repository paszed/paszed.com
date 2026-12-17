import { describe, expect, it } from "vitest";
import { workOfferings } from "@/config/work";
import { correspondenceTemplates } from "@/content/contact/correspondence";
import { resolveContactPreset } from "./resolve-contact-preset";

describe("Contact entry presets", () => {
  describe.each(["en", "de", "hu"] as const)("%s", (locale) => {
    const template = correspondenceTemplates[locale];

    it.each(workOfferings)("resolves $id", (offering) => {
      expect(
        resolveContactPreset(offering.id, offering.topic, template),
      ).toEqual({
        id: offering.id,
        topic: offering.topic,
        ...template.offerings[offering.id],
      });
    });
  });

  it.each([undefined, "", "unknown", ["web", "product"]])(
    "rejects an invalid offering identifier",
    (value) => {
      expect(
        resolveContactPreset(value, "support", correspondenceTemplates.en),
      ).toBeNull();
    },
  );

  it("rejects an offering without a correspondence category", () => {
    expect(
      resolveContactPreset("web", null, correspondenceTemplates.en),
    ).toBeNull();
  });

  it("rejects mismatched categories", () => {
    expect(
      resolveContactPreset("sponsorships", "technical", correspondenceTemplates.en),
    ).toBeNull();
  });
});
