import { expect, test } from "@playwright/test";

test("scroll animations preserve hydrated markup", async ({ page }) => {
  const hydrationErrors: string[] = [];

  page.on("console", (message) => {
    if (
      message.type() === "error" &&
      /hydrat|server rendered html|did not match/i.test(message.text())
    ) {
      hydrationErrors.push(message.text());
    }
  });

  page.on("pageerror", (error) => {
    hydrationErrors.push(error.message);
  });

  await page.emulateMedia({ reducedMotion: "no-preference" });

  await page.addInitScript(() => {
    const animate = Element.prototype.animate;
    const state = window as Window & { motionReveals?: number };

    Element.prototype.animate = function (keyframes, options) {
      if (this.hasAttribute("data-motion-reveal")) {
        state.motionReveals = (state.motionReveals ?? 0) + 1;
      }

      return animate.call(this, keyframes, options);
    };
  });

  await page.goto("/work");

  const target = page.locator("[data-motion-reveal]").first();
  await target.scrollIntoViewIfNeeded();

  await page.waitForFunction(() => {
    const state = window as Window & { motionReveals?: number };
    return (state.motionReveals ?? 0) > 0;
  });

  await expect(page.locator("[data-motion-revealed]")).toHaveCount(0);
  expect(hydrationErrors).toEqual([]);
});
