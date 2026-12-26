import { expect, test } from "@playwright/test";

const viewports = [
  { width: 320, height: 640 },
  { width: 375, height: 812 },
  { width: 390, height: 844 },
  { width: 430, height: 932 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
  { width: 1536, height: 960 },
  { width: 1920, height: 1080 },
  { width: 2560, height: 1440 },
];

const routes = [
  "/",
  "/about",
  "/projects",
  "/specs",
  "/work",
  "/work/project",
  "/contact",
  "/legal",
  "/privacy",
  "/imprint",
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

test("mobile navigation shares the theme and language preferences", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/projects");

  const header = page.getByRole("banner");
  await header.getByRole("button", { name: "Open navigation" }).click();

  const mobile = header.locator("#mobile-navigation");
  const preferences = mobile.getByRole("group", { name: "Preferences" });
  const language = preferences.getByRole("button", { name: "EN — Language: English" });
  const theme = preferences.getByRole("button", { name: /Switch to dark theme/ });

  await expect(mobile.getByRole("link", { name: "Projects", exact: true }))
    .toHaveAttribute("aria-current", "page");
  await expect(language).toBeInViewport();
  await expect(theme).toBeEnabled();

  await theme.click();
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
  await expect(header.getByRole("button", { name: "Close navigation" }))
    .toHaveAttribute("aria-expanded", "true");
  await expect(preferences.getByRole("button", { name: "Switch to light theme" }))
    .toBeVisible();

  await language.click();
  const german = preferences.getByRole("link", { name: "Deutsch" });
  await expect(german).toBeInViewport();
  await german.focus();
  await page.keyboard.press("Escape");
  await expect(language).toBeFocused();
  await expect(language).toHaveAttribute("aria-expanded", "false");
  await expect(mobile).toBeVisible();

  await language.click();
  await preferences.getByRole("link", { name: "Deutsch" }).click();
  await expect(page).toHaveURL(/\/de\/projects\/?$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "de");
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
  await expect(mobile).toHaveCount(0);

  await header.getByRole("button", { name: "Open navigation" }).click();
  await expect(mobile.getByRole("group", { name: "Einstellungen" }))
    .toBeVisible();
  await expect(mobile.getByRole("button", { name: "DE — Sprache: Deutsch" })).toBeVisible();
});
