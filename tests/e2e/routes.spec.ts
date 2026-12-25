import { expect, test } from "@playwright/test";

const paths = [
  "/",
  "/about",
  "/contact",
  "/projects",
  "/specs",
  "/work",
  "/work/project",
  "/legal",
  "/privacy",
  "/imprint",
  "/cookies",
];

const routes = ["", "/de", "/hu"].flatMap((prefix) =>
  paths.map((path) => path === "/" ? prefix || "/" : `${prefix}${path}`),
);

for (const route of routes) {
  test(`${route} renders its page structure`, async ({ page }) => {
    const response = await page.goto(route);

    expect(response?.ok()).toBe(true);
    await expect(page.getByRole("main")).toHaveCount(1);
    await expect(page.getByRole("contentinfo")).toHaveCount(1);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  });
}
