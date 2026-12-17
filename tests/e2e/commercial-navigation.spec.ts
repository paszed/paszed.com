import { expect, test } from "@playwright/test";

const locales = [
  {
    locale: "en",
    prefix: "",
    role: "Founder & Software Engineer",
    work: "Work with me",
    about: "About me",
    builder: "Configure your project",
    process: "How we work together",
  },
  {
    locale: "de",
    prefix: "/de",
    role: "Gründer & Softwareentwickler",
    work: "Mit mir arbeiten",
    about: "Über mich",
    builder: "Projekt konfigurieren",
    process: "Ablauf der Zusammenarbeit",
  },
  {
    locale: "hu",
    prefix: "/hu",
    role: "Alapító és szoftvermérnök",
    work: "Dolgozz velem",
    about: "Rólam",
    builder: "Projekt konfigurálása",
    process: "Az együttműködés folyamata",
  },
];

for (const content of locales) {
  test(`commercial navigation works in ${content.locale}`, async ({ page }) => {
    await page.goto(`/${content.locale}`);

    const main = page.locator("main");

    await expect(main.getByText(content.role, { exact: true })).toBeVisible();

    const work = main.getByRole("link", {
      name: content.work,
      exact: true,
    });

    await expect(work).toHaveAttribute("href", `${content.prefix}/work`);

    await expect(main.getByRole("link", {
      name: content.about,
      exact: true,
    })).toHaveAttribute("href", `${content.prefix}/about`);

    await expect(main.getByRole("link", {
      name: content.builder,
      exact: true,
    })).toHaveAttribute("href", `${content.prefix}/work/project`);

    await work.click();

    await expect(page).toHaveURL(
      new URL(`${content.prefix}/work`, page.url()).href,
    );

    await expect(main.getByRole("heading", {
      name: content.process,
      exact: true,
    })).toBeVisible();

    await main.getByRole("link", {
      name: content.builder,
      exact: true,
    }).click();

    await expect(page).toHaveURL(
      new URL(`${content.prefix}/work/project`, page.url()).href,
    );

    await expect(main.getByRole("heading", { level: 1 })).toBeVisible();
  });
}
