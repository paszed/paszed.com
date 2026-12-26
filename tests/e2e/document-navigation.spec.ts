import { expect, test } from "@playwright/test";

const routes = ["/legal"];

for (const route of routes) {
  test.describe(`Document navigation: ${route}`, () => {
    test("supports mobile switcher and document navigation", async ({ page }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto(route);

      const trigger = page.getByTestId("mobile-document-trigger");
      const disclosure = trigger.locator("..");
      const nav = disclosure.locator("nav");

      await expect(trigger).toBeVisible();
      await expect(trigger).toHaveAttribute("aria-expanded", "false");
      await expect(nav).toBeHidden();

      await page.evaluate(() => document.fonts.ready);
      const heading = page.getByRole("heading", { level: 1 });
      const headingBefore = await heading.boundingBox();

      await trigger.focus();
      await trigger.press("Enter");
      await expect(nav).toBeVisible();
      await expect(trigger).toHaveAttribute("aria-expanded", "true");
      expect(await heading.boundingBox()).toEqual(headingBefore);

      const active = nav.locator("[aria-current=page]");
      await expect(active).toHaveCount(1);

      const next = nav.locator("a:not([aria-current])").first();
      await next.focus();
      await next.press("Escape");

      await expect(nav).toBeHidden();
      await expect(trigger).toBeFocused();

      await trigger.press("Space");
      await expect(nav).toBeVisible();

      const href = await next.getAttribute("href");
      expect(href).toBeTruthy();

      await next.click();
      await expect(page).toHaveURL(new URL(href!, page.url()).href);
      await expect(trigger).toBeVisible();
      await expect(nav).toBeHidden();

      await trigger.click();
      await expect(nav.locator("[aria-current=page]")).toHaveCount(1);
      await page.locator("header").first().click({ position: { x: 4, y: 4 } });
      await expect(nav).toBeHidden();
      await expect(trigger).toHaveAttribute("aria-expanded", "false");
    });

    for (const width of [320, 639, 640, 768, 1440]) {
      test(`preserves navigation layout at ${width}px`, async ({ page }) => {
        await page.setViewportSize({ width, height: 844 });
        await page.goto(route);

        const trigger = page.getByTestId("mobile-document-trigger");
        const sidebar = page.getByRole("main").locator("aside");

        if (width < 640) {
          await expect(trigger).toBeVisible();
          await expect(sidebar).toBeHidden();

          const bounds = await trigger.boundingBox();
          expect(bounds?.height).toBeGreaterThanOrEqual(44);

          await trigger.click();
          await expect(trigger.locator("..").getByRole("navigation")).toBeVisible();
        } else {
          await expect(trigger).toBeHidden();
          await expect(sidebar).toBeVisible();
          await expect(sidebar.getByRole("navigation")).toBeVisible();
        }

        await page.evaluate(() => document.fonts.ready);

        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );

        expect(overflow).toBeLessThanOrEqual(1);
      });
    }
  });
}
