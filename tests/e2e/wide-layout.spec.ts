import { expect, test } from "@playwright/test";

const routes = ["/", "/about", "/projects"];
const containerSelector = "[class~=\"max-w-[var(--site-container-width)]\"]";
const documentSelector =
  `[class~="max-w-[var(--site-document-shell-width)]"]`;

const viewports = [
  { width: 1536, height: 960, maximum: 1440 },
  { width: 1920, height: 1080, maximum: 1600 },
  { width: 2560, height: 1440, maximum: 1800 },
];

for (const viewport of viewports) {
  for (const route of [...routes, "/legal"]) {
    test(`${route} uses its responsive width at ${viewport.width}px`, async ({ page }) => {
      await page.setViewportSize({
        width: viewport.width,
        height: viewport.height,
      });

      const response = await page.goto(route);
      expect(response?.ok()).toBe(true);

      await expect(page.getByRole("main")).toBeVisible();
      await page.evaluate(() => document.fonts.ready);

      const documents = route === "/legal";
      const selector = documents ? documentSelector : containerSelector;
      const maximum = documents
        ? Math.max(1600, viewport.maximum)
        : viewport.maximum;

      for (const section of ["header", "main", "footer"]) {
        const elements = page.locator(
          selector.split(", ").flatMap(item => [`${section}${item}`, `${section} ${item}`]).join(", "),
        );

        await expect.poll(async () => {
          return elements.evaluateAll((nodes, cap) => {
            const element = [...nodes].sort(
              (a, b) => b.getBoundingClientRect().width -
                a.getBoundingClientRect().width,
            )[0];

            if (!element) return Infinity;

            let available = Math.min(
              document.documentElement.clientWidth,
              document.body.clientWidth,
            );

            for (
              let parent = element.parentElement;
              parent && parent !== document.body;
              parent = parent.parentElement
            ) {
              const style = getComputedStyle(parent);
              const borders =
                parseFloat(style.borderLeftWidth) +
                parseFloat(style.borderRightWidth);

              available -= Math.max(
                0,
                parent.offsetWidth - parent.clientWidth - borders,
              );
            }

            const expected = Math.min(cap, available);
            return Math.abs(
              element.getBoundingClientRect().width - expected,
            );
          }, maximum);
        }, { message: `${route}: ${section} width mismatch` })
          .toBeLessThanOrEqual(2);
      }

      expect(await page.evaluate(() =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
      )).toBeLessThanOrEqual(2);
    });
  }
}
