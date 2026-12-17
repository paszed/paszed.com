import { expect, test } from "@playwright/test";

test("consented analytics reaches the isolated backend", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("paszed:privacy:analytics", "enabled");
  });

  const delivery = page.waitForResponse((response) =>
    new URL(response.url()).pathname === "/api/analytics"
    && response.request().method() === "POST",
  );

  await page.goto("/en");

  const response = await delivery;

  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({ ok: true });
});
