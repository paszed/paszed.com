import { expect, test } from "@playwright/test";

test.describe("Website resilience", () => {
  test("remains usable when analytics returns HTTP 500", async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem("paszed:privacy:analytics", "enabled");
    });

    await page.route("**/api/analytics", (route) =>
      route.fulfill({ status: 500, body: "Unavailable" }),
    );

    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));

    await page.goto("/en");
    await expect(page.locator("main")).toBeVisible();
    await page.getByRole("banner").getByRole("link", { name: "About", exact: true }).click();
    await expect(page).toHaveURL(/\/about\/?$/);
    await expect(page.locator("main")).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("remains usable when analytics requests fail", async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem("paszed:privacy:analytics", "enabled");
    });

    await page.route("**/api/analytics", (route) => route.abort("failed"));

    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));

    await page.goto("/en");
    await expect(page.locator("main")).toBeVisible();
    await page.locator("header").getByRole("link", { name: "Projects", exact: true }).click();
    await expect(page).toHaveURL(/\/projects\/?$/);
    await expect(page.locator("main")).toBeVisible();
    expect(errors).toEqual([]);
  });

  for (const storage of ["localStorage", "sessionStorage"] as const) {
    test(`remains usable without ${storage}`, async ({ page }) => {
      await page.addInitScript((name) => {
        if (name === "sessionStorage") {
          localStorage.setItem("paszed:privacy:analytics", "enabled");
        }

        Object.defineProperty(window, name, {
          configurable: true,
          get() {
            throw new DOMException("Storage unavailable", "SecurityError");
          },
        });
      }, storage);

      const errors: string[] = [];
      page.on("pageerror", (error) => errors.push(error.message));

      await page.goto("/en");
      await expect(page.locator("main")).toBeVisible();
      await page.getByRole("banner").getByRole("link", { name: "About", exact: true }).click();
      await expect(page).toHaveURL(/\/about\/?$/);
      await expect(page.locator("main")).toBeVisible();
      await expect(page.locator("footer")).toBeVisible();
      expect(errors).toEqual([]);
    });
  }

  test("preserves core content when images fail", async ({ page }) => {
    await page.route("**/*", (route) => {
      if (route.request().resourceType() === "image") {
        return route.abort("failed");
      }
      return route.continue();
    });

    await page.goto("/en");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.locator("header")).toBeVisible();
    await expect(page.locator("footer")).toBeVisible();
    await expect(page.locator("footer").locator("a[href=\"mailto:edvard@paszed.com\"]")).toBeVisible();
  });
});

test("preserves website content when WebGL is unavailable", async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      type: string,
      ...args: unknown[]
    ) {
      if (["webgl", "webgl2", "experimental-webgl"].includes(type)) {
        return null;
      }
      return Reflect.apply(original, this, [type, ...args]);
    } as typeof original;
  });

  await page.goto("/en/specs");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.locator("footer").scrollIntoViewIfNeeded();
  await expect(page.getByText("Preview unavailable", { exact: true }).first()).toBeVisible();
  await expect(page.locator("footer")).toBeVisible();

  await page.evaluate(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  });

  await expect(page.getByRole("banner"))
    .toHaveAttribute("data-navbar-hidden", "false");

  await page.getByRole("banner").getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL(/\/about\/?$/);
});
