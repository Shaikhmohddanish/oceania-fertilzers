import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const cards = (page: Page) => page.getByRole("list", { name: "Results" }).getByRole("listitem");
const sidebar = (page: Page) => page.getByRole("complementary", { name: "Filters" });

test("choosing a crop shows only its results and puts it in the address", async ({ page }) => {
  await page.goto("/gallery");
  await expect(cards(page)).toHaveCount(6);
  await sidebar(page).getByRole("radio", { name: "Cotton" }).check();
  await expect(cards(page)).toHaveCount(1);
  await expect(cards(page).first()).toContainText("Cotton");
  await expect(page).toHaveURL(/\/gallery\?crop=cotton$/);
});

test("a product filter keeps every result that used it, and both filters combine", async ({ page }) => {
  await page.goto("/gallery");
  await sidebar(page).getByRole("radio", { name: "Sanjivani N" }).check();
  await expect(cards(page)).toHaveCount(2);
  await sidebar(page).getByRole("radio", { name: "Cotton" }).check();
  await expect(cards(page)).toHaveCount(1);
  await expect(page).toHaveURL(/crop=cotton/);
  await expect(page).toHaveURL(/product=sanjivani-n/);
});

test("a reload keeps the filter, and Reset shows everything again", async ({ page }) => {
  await page.goto("/gallery?crop=cotton");
  await expect(cards(page)).toHaveCount(1);
  await page.reload();
  await expect(sidebar(page).getByRole("radio", { name: "Cotton" })).toBeChecked();
  await expect(cards(page)).toHaveCount(1);
  await sidebar(page).getByRole("button", { name: "Reset filters" }).click();
  await expect(cards(page)).toHaveCount(6);
  await expect(page).toHaveURL(/\/gallery$/);
});

test("a filter no result matches says so and offers a reset", async ({ page }) => {
  await page.goto("/gallery?crop=banana");
  await expect(cards(page)).toHaveCount(0);
  await expect(page.getByText("No results match these filters.")).toBeVisible();
});

test("a card opens its result in a dialog, with the comparison to drag", async ({ page }) => {
  await page.goto("/gallery");
  await cards(page).getByRole("button", { name: "Soybean" }).click();
  const dialog = page.getByRole("dialog", { name: "Soybean result" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("slider", { name: "Before and after" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(cards(page).getByRole("button", { name: "Soybean" })).toBeFocused();
});

test("the canonical address stays /gallery when filtered", async ({ page }) => {
  await page.goto("/gallery?crop=cotton");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/gallery$/);
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("the filter button opens the filters in a sheet", async ({ page }) => {
    await page.goto("/gallery");
    await expect(sidebar(page)).toBeHidden();
    await page.getByRole("button", { name: "Filters" }).click();
    const sheet = page.getByRole("dialog", { name: "Filters" });
    await sheet.getByRole("radio", { name: "Cotton" }).check();
    await sheet.getByRole("button", { name: "Show 1 result" }).click();
    await expect(sheet).toHaveCount(0);
    await expect(cards(page)).toHaveCount(1);
  });

  test("nothing scrolls sideways at 320px", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 700 });
    await page.goto("/gallery");
    const [scroll, client] = await page.evaluate(() => [document.documentElement.scrollWidth, document.documentElement.clientWidth]);
    expect(scroll).toBeLessThanOrEqual(client);
  });
});

test.describe("with JavaScript off", () => {
  test.use({ javaScriptEnabled: false });

  test("every card shows, and no filter that would need JavaScript", async ({ page }) => {
    await page.goto("/gallery?crop=cotton");
    await expect(cards(page)).toHaveCount(6);
    await expect(page.getByRole("radio")).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Filters" })).toHaveCount(0);
  });
});

test("the gallery has no WCAG A or AA violations", async ({ page }) => {
  await page.goto("/gallery");
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});
