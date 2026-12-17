import { describe, expect, it } from "vitest";
import { getContrastForeground } from "./get-contrast-foreground";

describe("Color contrast foreground", () => {
  it.each(["#000000", "#030303", "#30302f"])(
    "selects a light foreground for %s",
    color => {
      expect(getContrastForeground(color)).toBe("#ffffff");
    },
  );

  it.each(["#ffffff", "#f0f0ed", "#d6d1c7"])(
    "selects a dark foreground for %s",
    color => {
      expect(getContrastForeground(color)).toBe("#151515");
    },
  );
});
