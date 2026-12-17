import { expect, test } from "@playwright/test";

const projects = [
  ["Landing page", "Present a product"],
  ["Website", "Generate leads"],
  ["E-commerce", "Sell products"],
  ["Web application", "Manage data"],
  ["Mobile application", "Manage customers"],
  ["Custom project", "Validate an idea"],
] as const;

for (const width of [390, 1440]) {
  for (const [type, objective] of projects) {
    test(`${type} renders a design preview at ${width}px`, async ({ page }, testInfo) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/work/project");

      const decline = page.getByRole("button", {
        name: "Decline analytics",
        exact: true,
      });

      if (await decline.isVisible()) await decline.click();

      await page.getByRole("group", { name: "Project type" })
        .getByText(type, { exact: true }).click();

      if (type === "Custom project") {
        await page.getByRole("button", { name: "Yes", exact: true }).click();
      }

      const next = page.locator(
        `[data-analytics-id^="project-builder.step."]`,
      );

      await next.click();

      await page.getByRole("group", { name: "Objectives" })
        .getByText(objective, { exact: true }).click();

      await next.click();

      await expect(page.getByRole("heading", {
        name: "Design direction",
        exact: true,
      })).toBeVisible();

      await page.getByRole("button", {
        name: "Minimal",
        exact: true,
      }).click();

      if (width < 1024) {
        await page.getByRole("button", {
          name: "Design preview",
          exact: true,
        }).click();
      }

      const preview = page.getByRole("region", {
        name: "Design preview",
      });

      await expect(preview).toBeVisible();
      await expect(preview.locator("[data-build]")).toBeVisible();

      await page.screenshot({
        path: testInfo.outputPath("preview.png"),
      });
    });
  }
}
