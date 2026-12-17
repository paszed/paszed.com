import { expect, test } from "@playwright/test";

const viewports = [
  { width: 320, height: 720 },
  { width: 390, height: 844 },
  { width: 1440, height: 900 },
];

for (const viewport of viewports) {
  test(`project builder completes the workflow at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/work/project");

    const decline = page.getByRole("button", {
      name: "Decline analytics",
      exact: true,
    });

    if (await decline.isVisible()) await decline.click();

    await expect(page.getByRole("heading", {
      name: "Project Builder",
      exact: true,
    })).toBeVisible();

    const next = page.locator(
      `[data-analytics-id^="project-builder.step."]`,
    );

    await expect(next).toBeDisabled();

    await page.getByRole("group", { name: "Project type" })
      .getByText("Website", { exact: true }).click();

    await next.click();

    await expect(page.getByRole("heading", {
      name: "Project scope",
      exact: true,
    })).toBeVisible();

    await page.getByText("Generate leads", { exact: true }).click();
    await next.click();

    await expect(page.getByRole("heading", {
      name: "Design direction",
      exact: true,
    })).toBeVisible();

    await page.getByRole("button", { name: "Minimal", exact: true }).click();

    const previewTrigger = page.getByRole("button", {
      name: "Design preview",
      exact: true,
    });

    if (viewport.width < 1024) {
      await expect(previewTrigger).toBeVisible();
      await previewTrigger.click();

      const dialog = page.getByRole("dialog", { name: "Design preview" });

      await expect(dialog).toBeVisible();
      await expect(dialog.getByRole("region", {
        name: "Design preview",
      })).toBeVisible();

      await dialog.locator(
        `[data-analytics-id="project-builder.preview.close"]`,
      ).click();

      await expect(dialog).toHaveCount(0);

      await previewTrigger.click();
      await page.keyboard.press("Escape");
      await expect(dialog).toHaveCount(0);
    } else {
      await expect(previewTrigger).toBeHidden();
      await expect(page.getByRole("region", {
        name: "Design preview",
      })).toBeVisible();
    }

    await next.click();

    await expect(page.getByRole("heading", {
      name: "Project details",
      exact: true,
    })).toBeVisible();

    await next.click();

    const handoff = page.getByRole("button", {
      name: "Discuss project",
      exact: true,
    });

    await expect(handoff).toBeEnabled();

    expect(await page.evaluate(() =>
      document.documentElement.scrollWidth <= window.innerWidth,
    )).toBe(true);

    await handoff.click();

    await expect(page).toHaveURL(/contact.*source=project/);
  });
}
