import { expect, test } from "@playwright/test";

const viewports = [
  { width: 320, height: 640 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
];

const routes = [
  "/",
  "/about",
  "/projects",
  "/specs",
  "/work",
  "/work/project",
  "/contact",
  "/cookies",
];

for (const viewport of viewports) {
  test(`pages fit a ${viewport.width}px viewport`, async ({ page }) => {
    test.setTimeout(120_000);

    await page.setViewportSize(viewport);

    for (const route of routes) {
      await test.step(route, async () => {
        await page.goto(route);

        await expect(page.locator("main")).toBeVisible();

        await page.evaluate(async () => {
          await document.fonts.ready;
        });

        await expect.poll(
          () => page.evaluate(() =>
            document.documentElement.scrollWidth
            - document.documentElement.clientWidth,
          ),
          { message: `${route} overflows at ${viewport.width}px` },
        ).toBeLessThanOrEqual(1);
      });
    }
  });
}

test("mobile navigation opens, navigates and restores scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const trigger = page.getByRole("button", { name: "Open navigation" });

  await expect(trigger).toBeVisible();
  await trigger.click();

  await expect(page.getByRole("button", { name: "Close navigation" }))
    .toHaveAttribute("aria-expanded", "true");

  await page.locator("header")
    .getByRole("link", { name: "About", exact: true })
    .click();

  await expect(page).toHaveURL(/\/about\/?$/);
  await expect(trigger).toHaveAttribute("aria-expanded", "false");

  await expect.poll(
    () => page.evaluate(() => document.body.style.overflow),
  ).not.toBe("hidden");
});


test("privacy banner does not obstruct mobile navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const banner = page.getByRole("region", {
    name: "Privacy preferences",
  });

  await expect(banner).toBeVisible();

  await page.getByRole("button", { name: "Open navigation" }).click();

  await expect(banner).toBeHidden();

  await expect(
    page.getByRole("banner").getByRole("link", {
      name: "Start a conversation",
    }),
  ).toBeInViewport();

  await page.getByRole("button", { name: "Close navigation" }).click();

  await expect(banner).toBeVisible();
});
