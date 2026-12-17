import { expect, test } from "@playwright/test";

test.describe("Production recovery", () => {
  test.skip(process.env.PLAYWRIGHT_PRODUCTION !== "1", "Requires production build");

  test("recovers from lost connectivity", async ({ page, context }) => {
    await page.goto("/en");
    await expect(page.locator("main")).toBeVisible();

    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));

    try {
      await context.setOffline(true);
      await page.goto("/en/about");
      await expect(page.getByRole("heading", { name: "You are offline" })).toBeVisible();

      await context.setOffline(false);
      await page.getByRole("link", { name: "Return home" }).click();
      await expect(page.getByRole("heading", { name: /Edvard Pasz/i })).toBeVisible();
      await expect(page.getByRole("contentinfo")).toBeVisible();
    } finally {
      await context.setOffline(false);
    }
  });

  test("remains usable when service worker registration fails", async ({ page }) => {
    await page.addInitScript(() => {
      ServiceWorkerContainer.prototype.register = async () => {
        throw new DOMException("Registration unavailable", "SecurityError");
      };
    });

    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));

    await page.goto("/en");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await page.locator("header").getByRole("link", { name: "About", exact: true }).click();
    await expect(page).toHaveURL(/\/about\/?$/);
    await expect(page.getByRole("contentinfo")).toBeVisible();
    expect(errors).toEqual([]);
  });
});
