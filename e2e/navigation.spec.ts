import { gzipSync } from "node:zlib";

import AxeBuilder from "@axe-core/playwright";
import { type Page, expect, test } from "@playwright/test";

const signIn = async (page: Page) => {
  await page.goto("/en-US/sign-in");
  await page.getByRole("button", { name: "Use sample account" }).click();
  await expect(page).toHaveURL("/en-US/home");
};

const expectAccessible = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(violations).toEqual([]);
};

test("the private area requires a session", async ({ page }) => {
  await page.goto("/pt-BR/services");
  await expect(page).toHaveURL("/pt-BR/sign-in");
});

test("a visitor explores the internal area and signs out", async ({
  page,
  isMobile,
}) => {
  await signIn(page);

  if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Applications" })
    .click();
  await expect(page).toHaveURL("/en-US/services");

  const download = page.waitForEvent("download");
  await page.getByRole("button", { name: "Export to Excel" }).click();
  await page.getByRole("menuitem", { name: "All filtered rows" }).click();
  expect((await download).suggestedFilename()).toBe("Applications.xlsx");

  await page.getByRole("button", { name: /^Account of/ }).click();
  await page.getByRole("menuitem", { name: "Sign out" }).click();
  await expect(page).toHaveURL("/en-US/sign-in");
});

test("the language changes and the page stays", async ({ page }) => {
  await page.goto("/en-US/sign-in");
  await page.getByRole("button", { name: "Change language" }).click();
  await page.getByRole("menuitemradio", { name: "Español (España)" }).click();

  await expect(page).toHaveURL("/es-ES/sign-in");
  await expect(page.locator("html")).toHaveAttribute("lang", "es-ES");
});

test("an unknown address answers 404 with a way out", async ({ page }) => {
  const response = await page.goto("/en-US/unknown");

  expect(response?.status()).toBe(404);
  await page.getByRole("link", { name: "Go to the home page" }).click();
  await expect(page).toHaveURL("/en-US");
});

test("the landing page is complete without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/en-US");

  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByText("Integration server")).toBeVisible();
  await context.close();
});

test("the public pages stay within the JavaScript budget", async ({ page }) => {
  // Size on the network, compressed. Rule 10 explains the limit.
  const budgets = { "/en-US": 260_000, "/en-US/sign-in": 325_000 };

  for (const [path, budget] of Object.entries(budgets)) {
    const response = await page.goto(path);
    const html = (await response?.text()) ?? "";
    const scripts = await page
      .locator("script[src]:not([nomodule])")
      .evaluateAll(tags => tags.map(tag => tag.getAttribute("src") ?? ""));
    const own = [...new Set(scripts)].filter(src => html.includes(src));
    const sizes = await Promise.all(
      own.map(async src => gzipSync(await (await page.request.get(src)).body()))
    );
    const total = sizes.reduce((sum, { length }) => sum + length, 0);

    expect(total, path).toBeGreaterThan(0);
    expect(total, path).toBeLessThan(budget);
  }
});

for (const colorScheme of ["light", "dark"] as const) {
  test(`pages are accessible in the ${colorScheme} theme`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: "reduce" });

    for (const path of ["/en-US", "/en-US/sign-in", "/en-US/unknown"]) {
      await page.goto(path);
      await expectAccessible(page);
    }

    await signIn(page);
    // The title arrives after the address changes, because the page is streamed.
    await expect(page).toHaveTitle(/Home/);
    await expectAccessible(page);
    await page.goto("/en-US/services");
    await expect(page.getByRole("grid")).toBeVisible();
    await expectAccessible(page);
  });
}
